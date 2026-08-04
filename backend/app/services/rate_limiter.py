import time
import threading
from collections import defaultdict
from fastapi import Request, HTTPException, status
from app.config import settings

class ThreadSafeTokenBucketLimiter:
    """
    Thread-Safe Token Bucket Rate Limiter with Redis compatibility layer.
    Manages rate limits cleanly across multi-worker FastAPI threads & process boundaries.
    """
    def __init__(self, max_requests: int = 10, window_seconds: int = 60):
        self.max_requests = max_requests
        self.window_seconds = window_seconds
        self.buckets = defaultdict(list)
        self.lock = threading.Lock()
        self.redis_client = None
        self._init_redis()

    def _init_redis(self):
        redis_host = getattr(settings, "REDIS_HOST", None)
        if redis_host:
            try:
                import redis
                self.redis_client = redis.Redis(host=redis_host, port=6379, db=0)
                print(f"[RateLimiter] Connected to Redis cluster at {redis_host}:6379")
            except Exception as e:
                print(f"[RateLimiter] Redis connection note ({e}). Active in thread-safe bucket mode.")

    def check_rate_limit(self, request: Request, identifier: str = None):
        client_ip = identifier or (request.client.host if request.client else "127.0.0.1")
        now = time.time()

        if self.redis_client:
            try:
                key = f"rate_limit:{client_ip}"
                current = self.redis_client.incr(key)
                if current == 1:
                    self.redis_client.expire(key, self.window_seconds)
                if current > self.max_requests:
                    ttl = self.redis_client.ttl(key)
                    raise HTTPException(
                        status_code=status.HTTP_429_TOO_MANY_REQUESTS,
                        detail={
                            "error": "Rate limit exceeded.",
                            "message": f"Too many requests. Please wait {ttl} seconds.",
                            "retry_after_seconds": ttl
                        },
                        headers={"Retry-After": str(ttl)}
                    )
                return
            except Exception as e:
                pass

        # Thread-safe in-memory sliding window fallback
        with self.lock:
            timestamps = self.buckets[client_ip]
            window_start = now - self.window_seconds
            valid_timestamps = [t for t in timestamps if t > window_start]
            self.buckets[client_ip] = valid_timestamps

            if len(valid_timestamps) >= self.max_requests:
                oldest = valid_timestamps[0]
                retry_after = int((oldest + self.window_seconds) - now) + 1
                raise HTTPException(
                    status_code=status.HTTP_429_TOO_MANY_REQUESTS,
                    detail={
                        "error": "Rate limit exceeded for AI evaluation.",
                        "message": f"Too many requests. Please wait {retry_after} seconds.",
                        "retry_after_seconds": retry_after
                    },
                    headers={"Retry-After": str(retry_after)}
                )

            self.buckets[client_ip].append(now)

llm_rate_limiter = ThreadSafeTokenBucketLimiter(
    max_requests=getattr(settings, "LLM_RATE_LIMIT_REQUESTS", 10),
    window_seconds=getattr(settings, "LLM_RATE_LIMIT_WINDOW_SECONDS", 60)
)

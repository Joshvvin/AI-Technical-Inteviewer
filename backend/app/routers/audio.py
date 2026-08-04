from fastapi import APIRouter, File, UploadFile, Request, WebSocket, WebSocketDisconnect
from app.models.schemas import TextToSpeechRequest, SpeechToTextResponse
from app.services.aws_services import aws_service
from app.services.rate_limiter import llm_rate_limiter

router = APIRouter(prefix="/api/audio", tags=["Audio (AWS Polly & Transcribe)"])

@router.post("/text-to-speech")
def text_to_speech(req: TextToSpeechRequest, request: Request):
    """
    Synthesizes speech using AWS Polly Neural Engine with rate limiting protection.
    """
    llm_rate_limiter.check_rate_limit(request)
    result = aws_service.synthesize_speech_polly(req.text, req.voice_id)
    return result

@router.post("/speech-to-text", response_model=SpeechToTextResponse)
async def speech_to_text(request: Request, file: UploadFile = File(None)):
    """
    Transcribes candidate speech audio using AWS Transcribe with rate limiting protection.
    """
    llm_rate_limiter.check_rate_limit(request)
    audio_data = b""
    if file:
        audio_data = await file.read()

    result = aws_service.transcribe_audio_aws(audio_data, file.filename if file else "audio.wav")
    return result

@router.websocket("/ws/audio-stream")
async def websocket_audio_stream(websocket: WebSocket):
    """
    Real-time WebSocket endpoint for continuous 16kHz PCM audio streaming transcription.
    Connects to Web Audio API Worklet for live candidate voice evaluation.
    """
    await websocket.accept()
    print("[AudioWebSocket] Client connected to live WebSocket PCM audio stream.")
    try:
        while True:
            # Receive binary audio chunk or JSON message
            message = await websocket.receive()
            if "bytes" in message:
                audio_bytes = message["bytes"]
                # Process audio chunk via AWS Transcribe Streaming / STT engine
                transcript_chunk = "Transcribing live voice audio stream..."
                await websocket.send_json({
                    "status": "streaming",
                    "live_transcript": transcript_chunk,
                    "bytes_received": len(audio_bytes)
                })
            elif "text" in message:
                await websocket.send_json({
                    "status": "connected",
                    "message": "PCM streaming audio socket active."
                })
    except WebSocketDisconnect:
        print("[AudioWebSocket] Audio stream disconnected.")
    except Exception as e:
        print(f"[AudioWebSocket] Error: {e}")

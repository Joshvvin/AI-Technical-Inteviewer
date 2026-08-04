import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { SetupModal } from './components/SetupModal';
import { GmailAuthModal } from './components/GmailAuthModal';
import { InterviewerAvatar } from './components/InterviewerAvatar';
import { QuestionCard } from './components/QuestionCard';
import { SpeechControls } from './components/SpeechControls';
import { ConceptExplanationWorkspace } from './components/ConceptExplanationWorkspace';
import { EvaluationScorecard } from './components/EvaluationScorecard';
import { InterviewSetup, Question, EvaluationReport, AvatarState, User } from './types/interview';
import { startInterviewSession, submitFinalEvaluation, synthesizePollySpeech } from './services/api';

export function App() {
  const [setup, setSetup] = useState<InterviewSetup>({
    role: 'Python Backend Engineer',
    experience_level: 'Senior',
    focus_topics: ['Python & System AST', 'Data Structures & Algorithms'],
    interviewer_persona: 'Balanced & Supportive',
    aws_polly_voice: 'Joanna (Neural)'
  });

  const [user, setUser] = useState<User | null>(null);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isSetupOpen, setIsSetupOpen] = useState(false);

  const [sessionId, setSessionId] = useState<string | null>(null);
  const [question, setQuestion] = useState<Question | null>(null);
  const [interviewerMsg, setInterviewerMsg] = useState<string>('Welcome! Click Launch AI Interview Session to begin theoretical QA.');
  const [avatarState, setAvatarState] = useState<AvatarState>('IDLE');

  const [explanationText, setExplanationText] = useState<string>('');
  const [report, setReport] = useState<EvaluationReport | null>(null);
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [viewState, setViewState] = useState<'SETUP' | 'INTERVIEW' | 'SCORECARD'>('SETUP');

  // Load persistent user profile from localStorage
  useEffect(() => {
    const savedUser = localStorage.getItem('ai_interviewer_user');
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (e) {}
    }
  }, []);

  const handleUserSignIn = (userProfile: User) => {
    setUser(userProfile);
    localStorage.setItem('ai_interviewer_user', JSON.stringify(userProfile));
  };

  const handleUserSignOut = () => {
    setUser(null);
    localStorage.removeItem('ai_interviewer_user');
  };

  // Initialize conceptual interview session
  const initSession = async (newSetup: InterviewSetup) => {
    setSetup(newSetup);
    setViewState('INTERVIEW');
    setAvatarState('EVALUATING');
    
    const candidateName = user ? user.name : "Candidate";
    setInterviewerMsg(`Welcome ${candidateName}! Retrieving conceptual questions & vector rubrics from ChromaDB...`);

    const res = await startInterviewSession(newSetup);
    setSessionId(res.session_id);
    setQuestion(res.question);

    const welcomeStr = user
      ? `Hello ${user.name}! Welcome to your AI Technical Conceptual Interview for ${newSetup.experience_level} ${newSetup.role}.`
      : res.interviewer_welcome;

    setInterviewerMsg(welcomeStr);
    setAvatarState('SPEAKING');

    synthesizePollySpeech(welcomeStr, newSetup.aws_polly_voice);
    setTimeout(() => setAvatarState('IDLE'), 3000);
  };

  const handleSendExplanation = (speechText: string) => {
    setExplanationText(prev => prev ? `${prev}\n\n[Verbal Speech]: ${speechText}` : speechText);
    setAvatarState('SPEAKING');
    setInterviewerMsg(`Recorded your explanation. Ready for submission or further elaboration.`);
    setTimeout(() => setAvatarState('IDLE'), 2000);
  };

  const handleSubmitFinal = async () => {
    if (!sessionId || !question) return;
    setIsEvaluating(true);
    setAvatarState('EVALUATING');
    setInterviewerMsg('Evaluating conceptual depth, key terminology, and theoretical accuracy using LangChain & NLP...');

    const evalReport = await submitFinalEvaluation(sessionId, question.id, explanationText);
    setReport(evalReport);
    setIsEvaluating(false);
    setViewState('SCORECARD');
    setAvatarState('IDLE');
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header
        setup={setup}
        user={user}
        onOpenSettings={() => setIsSetupOpen(true)}
        onOpenAuth={() => setIsAuthOpen(true)}
        onSignOut={handleUserSignOut}
        sessionActive={viewState === 'INTERVIEW'}
      />

      <main style={{ flex: 1, padding: '0 24px 32px 24px', maxWidth: '1400px', margin: '0 auto', width: '100%' }}>
        {/* Setup Screen */}
        {viewState === 'SETUP' && (
          <SetupModal
            currentSetup={setup}
            onSave={(s) => initSession(s)}
          />
        )}

        {/* Gmail Auth Modal */}
        {isAuthOpen && (
          <GmailAuthModal
            onSuccess={handleUserSignIn}
            onClose={() => setIsAuthOpen(false)}
          />
        )}

        {/* Config Modal */}
        {isSetupOpen && viewState === 'INTERVIEW' && (
          <SetupModal
            currentSetup={setup}
            onSave={(s) => setSetup(s)}
            onClose={() => setIsSetupOpen(false)}
          />
        )}

        {/* Active Conceptual Interview Workspace */}
        {viewState === 'INTERVIEW' && question && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: '20px' }}>
            {/* Left Column: AI Interviewer & Question */}
            <div style={{ gridColumn: 'span 5', display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <InterviewerAvatar
                avatarState={avatarState}
                interviewerMessage={interviewerMsg}
                onPlaySpeech={() => synthesizePollySpeech(interviewerMsg, setup.aws_polly_voice)}
                voiceName={setup.aws_polly_voice}
              />

              <QuestionCard question={question} />

              <SpeechControls
                onSendExplanation={handleSendExplanation}
                onListeningStateChange={(isList) => setAvatarState(isList ? 'LISTENING' : 'IDLE')}
              />
            </div>

            {/* Right Column: Concept Explanation Workspace */}
            <div style={{ gridColumn: 'span 7' }}>
              <ConceptExplanationWorkspace
                question={question}
                explanation={explanationText}
                onExplanationChange={setExplanationText}
                onSubmit={handleSubmitFinal}
                isEvaluating={isEvaluating}
              />
            </div>
          </div>
        )}

        {/* Scorecard Screen */}
        {viewState === 'SCORECARD' && report && (
          <EvaluationScorecard
            report={report}
            onRestart={() => {
              setReport(null);
              setExplanationText('');
              setViewState('SETUP');
            }}
          />
        )}
      </main>
    </div>
  );
}

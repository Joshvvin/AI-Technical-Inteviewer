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
  const [interviewerMsg, setInterviewerMsg] = useState<string>('Welcome! Configure your session to begin theoretical QA.');
  const [avatarState, setAvatarState] = useState<AvatarState>('IDLE');

  const [explanationText, setExplanationText] = useState<string>('');
  const [report, setReport] = useState<EvaluationReport | null>(null);
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [viewState, setViewState] = useState<'SETUP' | 'INTERVIEW' | 'SCORECARD'>('SETUP');

  // Check persistent auth / guest state on load
  useEffect(() => {
    const savedUser = localStorage.getItem('ai_interviewer_user');
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (e) {
        setIsAuthOpen(true);
      }
    } else {
      // Mandatory Initial Gate: Force Google Auth or Guest Selection
      setIsAuthOpen(true);
    }
  }, []);

  const handleUserSignIn = (userProfile: User) => {
    setUser(userProfile);
    setIsAuthOpen(false);
    localStorage.setItem('ai_interviewer_user', JSON.stringify(userProfile));
  };

  const handleUserSignOut = () => {
    setUser(null);
    localStorage.removeItem('ai_interviewer_user');
    setViewState('SETUP');
    setSessionId(null);
    setQuestion(null);
    setIsAuthOpen(true); // Re-open mandatory gate upon sign out
  };

  // Initialize conceptual interview session
  const initSession = async (newSetup: InterviewSetup) => {
    setSetup(newSetup);
    setViewState('INTERVIEW');
    setAvatarState('EVALUATING');
    
    const candidateName = user ? user.name : "Candidate";
    setInterviewerMsg(`Welcome ${candidateName}! Initializing interview session...`);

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
    setInterviewerMsg('Evaluating response, key terminology, and theoretical accuracy...');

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

        {/* Mandatory Auth / Guest Selection Gate Modal */}
        {isAuthOpen && (
          <GmailAuthModal
            onSuccess={handleUserSignIn}
            onClose={() => user && setIsAuthOpen(false)}
            isMandatoryGate={!user}
          />
        )}

        {/* Settings Re-configure Modal */}
        {isSetupOpen && (
          <SetupModal
            currentSetup={setup}
            onSave={(s) => {
              setSetup(s);
              setIsSetupOpen(false);
              initSession(s);
            }}
            onClose={() => setIsSetupOpen(false)}
          />
        )}

        {/* Active Conceptual Interview View */}
        {viewState === 'INTERVIEW' && question && (
          <div style={{ display: 'grid', gridTemplateColumns: '340px 1fr', gap: '24px', minHeight: 'calc(100vh - 140px)' }}>
            {/* Left Sidebar: AI Avatar & Speech Controls */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <InterviewerAvatar
                persona={setup.interviewer_persona}
                state={avatarState}
                currentMessage={interviewerMsg}
              />
              <SpeechControls
                onSendExplanation={handleSendExplanation}
                onListeningStateChange={(isListening) => {
                  setAvatarState(isListening ? 'LISTENING' : 'IDLE');
                }}
              />
            </div>

            {/* Right Main Area: Question & Response Workspace */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <QuestionCard question={question} />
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

        {/* Final Candidate Evaluation Scorecard View */}
        {viewState === 'SCORECARD' && report && (
          <EvaluationScorecard
            report={report}
            onRestart={() => {
              setViewState('SETUP');
              setSessionId(null);
              setQuestion(null);
              setExplanationText('');
            }}
          />
        )}
      </main>
    </div>
  );
}

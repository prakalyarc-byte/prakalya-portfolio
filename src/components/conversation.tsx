'use client';
import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { ArrowUpRight, ArrowRight, MessageCircle } from 'lucide-react';
import { answerQuestion, type Answer } from '@/lib/retrieval';

export function Conversation() {
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState<Answer | null>(null);
  const [asked, setAsked] = useState('');
  const ask = (q: string) => {
    setAsked(q);
    setQuestion('');
    setAnswer(answerQuestion(q));
  };
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (question.trim()) ask(question.trim());
  };
  return (
    <div className="conversation">
      <div className="conversation-intro">
        <span className="eyebrow">05 / IN CONVERSATION</span>
        <h2>
          Ask <em>Prakalya.</em>
        </h2>
        <p>
          A closer look at the work,
          <br />
          with sources to follow.
        </p>
        <span className="retrieval-label">
          <MessageCircle size={13} />
          REVIEWED LOCAL SEARCH · NO LLM
        </span>
      </div>
      <div className="conversation-body">
        <div className="question-suggestions">
          {[
            'Which projects use Python?',
            'How does Eco-Loop validate decisions?',
            'When does Prakalya graduate?',
            'How is Campus Marketplace secured?',
            'Why was Random Forest selected?',
            'What is your internship experience?',
            'Which projects demonstrate SRE or automation skills?',
            'Where can I find your LinkedIn profile?',
            'Which engineering trade-offs can I explore?',
            'Compare the projects',
          ].map((q) => (
            <button key={q} onClick={() => ask(q)}>
              {q}
              <ArrowUpRight size={15} />
            </button>
          ))}
        </div>
        {answer && (
          <div className="conversation-answer" role="status">
            <p className="eyebrow">{asked}</p>
            <p>{answer.text}</p>
            <div className="answer-sources">
              {answer.sources.map((s) => (
                <Link
                  key={s.href}
                  href={s.href}
                  target={s.href.startsWith('https:') ? '_blank' : undefined}
                  rel={s.href.startsWith('https:') ? 'noreferrer' : undefined}
                >
                  {s.label}
                  <ArrowUpRight size={12} />
                </Link>
              ))}
            </div>
          </div>
        )}
        <form onSubmit={submit} className="conversation-form">
          <label className="sr-only" htmlFor="portfolio-question">
            Ask about Prakalya’s engineering work
          </label>
          <input
            id="portfolio-question"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="What are you curious about?"
            maxLength={400}
            required
          />
          <button type="submit" aria-label="Ask question" disabled={!question.trim()}>
            <ArrowRight size={21} />
          </button>
        </form>
        <p className="small-note">
          Answers come from reviewed portfolio content. Questions stay in your browser.
        </p>
      </div>
    </div>
  );
}

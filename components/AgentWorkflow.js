"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./AgentWorkflow.module.css";

const steps = [
  ["Set the acceptance criteria", "I specify what a keyboard user should experience. Opening the menu should focus the first link. Escape should close it and return focus to the menu button."],
  ["Assign an isolated task", "I route the navigation change to Claude Code in its own Git worktree. That keeps the agent’s edits separate from other work in progress."],
  ["Hand off to Codex", "Codex picks up the same task and files. I ask it to check the keyboard path, including what happens after the menu disappears."],
  ["Review the interaction myself", "I try the menu with a keyboard and inspect the code. If focus gets lost, I send the task back with the steps to reproduce it. I decide when to merge."],
];

function MenuExample() {
  const trigger = useRef(null);
  const firstLink = useRef(null);
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("Open the menu to see where focus goes.");

  useEffect(() => {
    if (open) firstLink.current?.focus({ preventScroll: true });
  }, [open]);

  function closeMenu() {
    setOpen(false);
    trigger.current.focus({ preventScroll: true });
    setMessage(document.activeElement === trigger.current
      ? "Focus returned to the menu button. Try it again with the keyboard."
      : "The menu closed, but focus didn’t return to the button.");
  }

  return (
    <div className={styles.example}>
      <h3>Try the focus check</h3>
      <p>Open the menu, then press <kbd>Esc</kbd> or tap Close. Watch the blue outline.</p>
      <div
        className={styles.demo}
        onKeyDown={event => {
          if (open && event.key === "Escape") {
            event.preventDefault();
            closeMenu();
          }
        }}
        onBlur={event => {
          if (open && !event.currentTarget.contains(event.relatedTarget)) {
            setOpen(false);
            setMessage("Focus left the example. Open the menu to try again.");
          }
        }}
      >
        <div className={styles.bar}>
          <span>Portfolio</span>
          <button type="button" ref={trigger} aria-expanded={open} aria-controls="example-links"
            onPointerDown={event => event.currentTarget.focus({ preventScroll: true })}
            onClick={() => {
              if (open) return closeMenu();
              setMessage("Use Tab to move between links, or Escape to close.");
              setOpen(true);
            }}>
            {open ? "Close ×" : "Menu ☰"}
          </button>
        </div>
        <div id="example-links" hidden={!open} onClick={() => {
          setOpen(false);
          setMessage("Open the menu to see where focus goes.");
        }}>
          <a ref={firstLink} href="#work">Selected work</a>
          <a href="#about">About me</a>
          <a href="#contact">Contact</a>
        </div>
        {!open && <div className={styles.sample} aria-hidden="true">I design products<br />and <em>write the code.</em></div>}
      </div>
      <p className={styles.status} role="status">{message}</p>
    </div>
  );
}

export default function AgentWorkflow() {
  return (
    <section className={styles.workflow} id="workflow" aria-labelledby="workflow-title">
      <div className="shell">
        <div className="section-heading">
          <p className="eyebrow">Personal project / Agent orchestration</p>
          <h2 id="workflow-title">How I work with AI agents</h2>
          <p className={styles.lede}>
            I use an orchestrator to assign tasks and track which agent owns each one.
            When I switch between Claude Code and Codex, the brief, files, and edits stay together.
          </p>
        </div>
        <div className={styles.columns}>
          <div>
            <h3>Example walkthrough · Mobile navigation</h3>
            <ol className={styles.steps}>
              {steps.map(([title, detail], index) => (
                <li key={title}>
                  <span aria-hidden="true">0{index + 1}</span>
                  <div><h4>{title}</h4><p>{detail}</p></div>
                </li>
              ))}
            </ol>
          </div>
          <MenuExample />
        </div>
      </div>
    </section>
  );
}

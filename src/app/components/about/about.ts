import { Component, ElementRef, ViewChild } from '@angular/core';
import { journey, profile, projects, skillGroups } from '../../data/profile';

interface TerminalEntry {
  command: string;
  output: string[];
}

export const TERMINAL_SUGGESTIONS = ['whoami', 'skills', 'experience', 'projects', 'contact', 'resume', 'help'];

export function buildCommandResponses(): Record<string, readonly string[]> {
  const responses: Record<string, readonly string[]> = {
    whoami: [`${profile.name}`, `${profile.role} · ${profile.currentRole}`, `Focus: ${profile.focus}`],
    ls: ['about.txt', 'experience/', 'projects/', 'skills/', 'resume.pdf'],
    'ls skills/': skillGroups.map((group) => `${group.id}.txt`),
    skills: skillGroups.map((group) => `${group.label.padEnd(15)} ${group.items.join(', ')}`),
    experience: journey
      .slice()
      .reverse()
      .map((entry) => `${entry.date.padEnd(20)} ${entry.title}`),
    projects: projects.map((project) => `${project.title}: ${project.stack.slice(0, 4).join(' · ')}`),
    contact: [`email    ${profile.email}`, `linkedin ${profile.links.linkedin}`, `github   ${profile.links.github}`],
    resume: ['Opening resume.pdf…'],
    help: [...TERMINAL_SUGGESTIONS, 'ls', 'ls skills/', 'cat skills/<name>.txt', 'clear'],
  };

  for (const group of skillGroups) {
    responses[`cat skills/${group.id}.txt`] = group.items;
  }
  return responses;
}

@Component({
  selector: 'app-about',
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class AboutComponent {
  @ViewChild('cursorMeasure') private cursorMeasure?: ElementRef<HTMLSpanElement>;
  @ViewChild('history') private historyEl?: ElementRef<HTMLDivElement>;

  private readonly commandResponses = buildCommandResponses();
  private pastCommands: string[] = [];
  private historyIndex = -1;

  readonly profile = profile;
  readonly suggestions = TERMINAL_SUGGESTIONS;

  command = '';
  cursorLeft = 0;

  terminalHistory: TerminalEntry[] = [
    { command: 'whoami', output: [...this.commandResponses['whoami']] },
    { command: 'skills', output: [...this.commandResponses['skills']] },
  ];

  updateCommand(event: Event): void {
    if (event.target instanceof HTMLInputElement) {
      this.command = event.target.value;
      this.updateCursorPosition(event);
    }
  }

  runCommand(event: SubmitEvent): void {
    event.preventDefault();
    this.execute(this.command);
  }

  runSuggestion(command: string): void {
    this.execute(command);
  }

  execute(rawCommand: string): void {
    const command = rawCommand.trim();
    if (!command) {
      return;
    }

    this.pastCommands = [...this.pastCommands, command];
    this.historyIndex = -1;

    const normalizedCommand = command.toLowerCase();
    if (normalizedCommand === 'clear') {
      this.clearTerminal();
      return;
    }

    const output = this.commandResponses[normalizedCommand] ?? [
      `command not found: ${command}`,
      `type "help" to see what you can run`,
    ];

    this.terminalHistory = [...this.terminalHistory, { command, output: [...output] }];
    this.command = '';
    this.resetCursorPosition();

    if (normalizedCommand === 'resume' && typeof window !== 'undefined') {
      window.open(profile.resumeUrl, '_blank', 'noopener');
    }
    setTimeout(() => {
      const el = this.historyEl?.nativeElement;
      if (el) {
        el.scrollTop = el.scrollHeight;
      }
    });
  }

  navigateHistory(event: Event, direction: -1 | 1): void {
    if (this.pastCommands.length === 0 || !(event.target instanceof HTMLInputElement)) {
      return;
    }
    event.preventDefault();

    const last = this.pastCommands.length - 1;
    if (this.historyIndex === -1) {
      if (direction === 1) {
        return;
      }
      this.historyIndex = last;
    } else {
      this.historyIndex += direction;
    }

    if (this.historyIndex > last) {
      this.historyIndex = -1;
      this.command = '';
    } else {
      this.historyIndex = Math.max(0, this.historyIndex);
      this.command = this.pastCommands[this.historyIndex];
    }

    const input = event.target;
    input.value = this.command;
    input.setSelectionRange(this.command.length, this.command.length);
    this.updateCursorPosition(event);
  }

  clearTerminal(): void {
    this.terminalHistory = [];
    this.command = '';
    this.resetCursorPosition();
  }

  updateCursorPosition(event: Event): void {
    if (!(event.target instanceof HTMLInputElement) || !this.cursorMeasure) {
      return;
    }

    const input = event.target;
    const caretIndex = input.selectionStart ?? input.value.length;
    const measure = this.cursorMeasure.nativeElement;
    measure.textContent = input.value.slice(0, caretIndex);

    const inputStyle = getComputedStyle(input);
    this.cursorLeft =
      input.offsetLeft +
      measure.getBoundingClientRect().width +
      Number.parseFloat(inputStyle.paddingLeft) -
      input.scrollLeft;
  }

  private resetCursorPosition(): void {
    if (this.cursorMeasure) {
      this.cursorMeasure.nativeElement.textContent = '';
    }
    this.cursorLeft = 0;
  }
}

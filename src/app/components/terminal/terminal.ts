import { Component, ElementRef, ViewChild } from '@angular/core';
import { HOST, Line, TerminalShell, USER } from './terminal-shell';

interface TerminalEntry {
  /** Prompt path at the time the command ran; null for system messages. */
  path: string | null;
  command: string;
  output: Line[];
}

/** Buttons below the terminal. The paths start at ~, so they work from every directory. */
export const TERMINAL_SUGGESTIONS = [
  { label: 'About Me', command: 'cat ~/about.txt' },
  { label: 'Skills', command: 'cat ~/skills/*' },
  { label: 'Projects', command: 'cat ~/projects/*' },
  { label: 'Experience', command: 'cat ~/experience/*' },
  { label: 'Contact', command: 'cat ~/contact.txt' },
  { label: 'Help', command: 'help' },
];

@Component({
  selector: 'app-terminal',
  templateUrl: './terminal.html',
  styleUrl: './terminal.css',
})
export class TerminalComponent {
  @ViewChild('cursorMeasure') private cursorMeasure?: ElementRef<HTMLSpanElement>;
  @ViewChild('history') private historyEl?: ElementRef<HTMLDivElement>;
  @ViewChild('input') private inputEl?: ElementRef<HTMLInputElement>;

  readonly user = USER;
  readonly host = HOST;
  readonly suggestions = TERMINAL_SUGGESTIONS;
  readonly shell = new TerminalShell();

  command = '';
  cursorLeft = 0;
  entries: TerminalEntry[] = [];

  private historyIndex = -1;

  constructor() {
    this.entries = [
      { path: null, command: '', output: this.shell.motd() },
      { path: this.shell.promptPath, command: 'neofetch', output: this.shell.execute('neofetch').output },
    ];
    this.shell.history.splice(0);
  }

  get path(): string {
    return this.shell.promptPath;
  }

  onSubmit(event: Event): void {
    event.preventDefault();
    this.run(this.command);
  }

  runSuggestion(command: string): void {
    this.run(command);
    this.focusInput();
  }

  run(rawCommand: string): void {
    const path = this.shell.promptPath;
    const command = rawCommand.trim();
    const result = this.shell.execute(command);
    this.historyIndex = -1;

    if (result.clear) {
      this.entries = [];
    } else {
      this.entries = [...this.entries, { path, command, output: result.output }];
    }
    this.setCommand('');
    this.scrollToBottom();
  }

  onKeydown(event: KeyboardEvent): void {
    if (event.ctrlKey && (event.key === 'l' || event.key === 'L')) {
      event.preventDefault();
      this.entries = [];
      return;
    }
    if (event.ctrlKey && (event.key === 'c' || event.key === 'C')) {
      const input = event.target as HTMLInputElement;
      if (input.selectionStart !== input.selectionEnd) {
        return; // let the browser copy selected text
      }
      event.preventDefault();
      this.entries = [...this.entries, { path: this.shell.promptPath, command: this.command + '^C', output: [] }];
      this.setCommand('');
      this.scrollToBottom();
      return;
    }

    switch (event.key) {
      case 'Tab': {
        event.preventDefault();
        const { line, candidates } = this.shell.complete(this.command);
        if (candidates.length > 0) {
          this.entries = [
            ...this.entries,
            { path: this.shell.promptPath, command: this.command, output: [[{ text: candidates.join('  ') }]] },
          ];
          this.scrollToBottom();
        }
        this.setCommand(line);
        break;
      }
      case 'ArrowUp':
        event.preventDefault();
        this.navigateHistory(-1);
        break;
      case 'ArrowDown':
        event.preventDefault();
        this.navigateHistory(1);
        break;
    }
  }

  onInput(event: Event): void {
    this.command = (event.target as HTMLInputElement).value;
    this.updateCursorPosition();
  }

  /** Clicking anywhere in the window focuses the prompt, unless the user is selecting text. */
  focusInput(): void {
    if (typeof window !== 'undefined' && window.getSelection()?.toString()) {
      return;
    }
    this.inputEl?.nativeElement.focus({ preventScroll: true });
  }

  updateCursorPosition(): void {
    const input = this.inputEl?.nativeElement;
    if (!input || !this.cursorMeasure) {
      return;
    }
    const caretIndex = input.selectionStart ?? input.value.length;
    const measure = this.cursorMeasure.nativeElement;
    measure.textContent = input.value.slice(0, caretIndex);
    this.cursorLeft = measure.getBoundingClientRect().width - input.scrollLeft;
  }

  private navigateHistory(direction: -1 | 1): void {
    const history = this.shell.history;
    if (history.length === 0) {
      return;
    }
    if (this.historyIndex === -1) {
      if (direction === 1) {
        return;
      }
      this.historyIndex = history.length - 1;
    } else {
      this.historyIndex += direction;
    }

    if (this.historyIndex >= history.length) {
      this.historyIndex = -1;
      this.setCommand('');
    } else {
      this.historyIndex = Math.max(0, this.historyIndex);
      this.setCommand(history[this.historyIndex]);
    }
  }

  private setCommand(value: string): void {
    this.command = value;
    const input = this.inputEl?.nativeElement;
    if (input) {
      input.value = value;
      input.setSelectionRange(value.length, value.length);
    }
    setTimeout(() => this.updateCursorPosition());
  }

  private scrollToBottom(): void {
    setTimeout(() => {
      const el = this.historyEl?.nativeElement;
      if (el) {
        el.scrollTop = el.scrollHeight;
      }
    });
  }
}

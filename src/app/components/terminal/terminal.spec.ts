import { TestBed } from '@angular/core/testing';
import { TERMINAL_SUGGESTIONS, TerminalComponent } from './terminal';

describe('TerminalComponent', () => {
  it('boots with the motd and neofetch, without polluting history', () => {
    const component = TestBed.createComponent(TerminalComponent).componentInstance;
    expect(component.entries).toHaveLength(2);
    expect(component.entries[1].command).toBe('neofetch');
    expect(component.shell.history).toHaveLength(0);
  });

  it('runs every button without an error, from any directory', () => {
    const component = TestBed.createComponent(TerminalComponent).componentInstance;
    for (const directory of ['~', '~/skills', '/']) {
      component.run(`cd ${directory}`);
      for (const { label, command } of TERMINAL_SUGGESTIONS) {
        component.run(command);
        const output = component.entries.at(-1)?.output ?? [];
        expect(output.length, label).toBeGreaterThan(0);
        expect(output.flat().some((s) => s.tone === 'err'), label).toBe(false);
      }
    }
  });

  it('records the prompt path each command ran in', () => {
    const component = TestBed.createComponent(TerminalComponent).componentInstance;
    component.run('cd experience');
    component.run('ls');
    expect(component.entries.at(-1)?.path).toBe('~/experience');
    expect(component.path).toBe('~/experience');
  });
});

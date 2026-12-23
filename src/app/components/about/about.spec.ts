import { TestBed } from '@angular/core/testing';
import { AboutComponent, TERMINAL_SUGGESTIONS, buildCommandResponses } from './about';

describe('AboutComponent terminal', () => {
  it('has a response for every suggested command except clear', () => {
    const responses = buildCommandResponses();
    for (const command of TERMINAL_SUGGESTIONS) {
      expect(responses[command], command).toBeDefined();
    }
    expect(responses['cat skills/backend.txt']).toContain('Spring Boot');
  });

  it('runs suggestions, reports unknown commands and clears', () => {
    const component = TestBed.createComponent(AboutComponent).componentInstance;
    const initial = component.terminalHistory.length;

    component.runSuggestion('experience');
    expect(component.terminalHistory).toHaveLength(initial + 1);
    expect(component.terminalHistory.at(-1)?.output.join(' ')).toContain('LTM');

    component.execute('sudo rm -rf /');
    expect(component.terminalHistory.at(-1)?.output[0]).toContain('command not found');

    component.execute('clear');
    expect(component.terminalHistory).toHaveLength(0);
  });
});

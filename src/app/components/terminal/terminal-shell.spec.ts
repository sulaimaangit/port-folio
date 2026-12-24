import { Line, TerminalShell } from './terminal-shell';

const text = (lines: Line[]): string => lines.map((line) => line.map((s) => s.text).join('')).join('\n');

describe('TerminalShell', () => {
  let shell: TerminalShell;

  beforeEach(() => {
    shell = new TerminalShell(() => new Date(2026, 11, 24, 10, 30, 0));
  });

  it('lists the home directory, hiding dotfiles unless -a is given', () => {
    const ls = text(shell.execute('ls').output);
    expect(ls).toContain('about.txt');
    expect(ls).toContain('skills');
    expect(ls).not.toContain('.bashrc');
    expect(text(shell.execute('ls -la').output)).toContain('.bashrc');
  });

  it('marks directories with the dir tone', () => {
    const [line] = shell.execute('ls').output;
    expect(line.find((s) => s.text === 'skills')?.tone).toBe('dir');
    expect(line.find((s) => s.text === 'about.txt')?.tone).toBeUndefined();
  });

  it('changes directory and updates the prompt path', () => {
    expect(shell.promptPath).toBe('~');
    shell.execute('cd skills');
    expect(shell.promptPath).toBe('~/skills');
    expect(text(shell.execute('pwd').output)).toBe('/home/sulaimaan/skills');
    shell.execute('cd ..');
    expect(shell.promptPath).toBe('~');
    shell.execute('cd /');
    expect(shell.promptPath).toBe('/');
    shell.execute('cd');
    expect(shell.promptPath).toBe('~');
  });

  it('reports bash-style errors', () => {
    expect(text(shell.execute('cd nope').output)).toBe('bash: cd: nope: No such file or directory');
    expect(text(shell.execute('cd about.txt').output)).toBe('bash: cd: about.txt: Not a directory');
    expect(text(shell.execute('cat skills').output)).toBe('cat: skills: Is a directory');
    expect(text(shell.execute('foo').output)).toBe('foo: command not found');
    expect(shell.execute('foo').output[0][0].tone).toBe('err');
  });

  it('cats files, including globs', () => {
    expect(text(shell.execute('cat skills/backend.txt').output)).toContain('Spring Boot');
    const all = text(shell.execute('cat projects/*').output);
    expect(all).toContain('# E-Commerce Microservices Platform');
    expect(all).toContain('# Cloud-Ready Full-Stack Delivery');
    expect(all).toContain('# IPL Auction Website');
    expect(all).toContain('status: In development');
  });

  it('prints a tree with a summary', () => {
    expect(text(shell.execute('tree').output)).toMatch(/3 directories, \d+ files/);
  });

  it('completes commands and paths', () => {
    expect(shell.complete('neo').line).toBe('neofetch ');
    expect(shell.complete('cat ab').line).toBe('cat about.txt ');
    expect(shell.complete('cd sk').line).toBe('cd skills/');
    expect(shell.complete('cat skills/ba').line).toBe('cat skills/backend.txt ');
    expect(shell.complete('c').candidates).toEqual(expect.arrayContaining(['cd', 'cat', 'clear']));
  });

  it('records history and handles clear', () => {
    shell.execute('whoami');
    shell.execute('date');
    expect(text(shell.execute('history').output)).toContain('2  date');
    expect(shell.execute('clear').clear).toBe(true);
    expect(text(shell.execute('whoami').output)).toBe('sulaimaan');
  });
});

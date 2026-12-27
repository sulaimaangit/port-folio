import { buildStats, journey, profile, projects, skillGroups } from '../../data/profile';

export type Tone = 'dir' | 'err' | 'hi' | 'dim';
export interface Segment {
  text: string;
  tone?: Tone;
}
export type Line = Segment[];

export interface ShellResult {
  output: Line[];
  clear?: boolean;
}

interface FileNode {
  kind: 'file';
  content: string[];
}
interface DirNode {
  kind: 'dir';
  children: Record<string, FsNode>;
}
type FsNode = FileNode | DirNode;

export const USER = 'sulaimaan';
export const HOST = 'portfolio';
const HOME = `/home/${USER}`;

const file = (content: string[]): FileNode => ({ kind: 'file', content });
const dir = (children: Record<string, FsNode>): DirNode => ({ kind: 'dir', children });
const plain = (text: string): Line => [{ text }];
const error = (text: string): Line => [{ text, tone: 'err' }];

function buildHome(): DirNode {
  const experience: Record<string, FsNode> = {};
  for (const entry of [...journey].reverse()) {
    experience[`${entry.id}.txt`] = file([
      `# ${entry.title}`,
      `${entry.date} · ${entry.summary}`,
      '',
      ...entry.details.map((detail) => `- ${detail}`),
      '',
      `Tags: ${entry.tags.join(', ')}`,
      '',
    ]);
  }

  const projectFiles: Record<string, FsNode> = {};
  for (const project of projects) {
    projectFiles[`${project.id}.md`] = file([
      `# ${project.title}`,
      ...(project.status ? [`Status: ${project.status}`] : []),
      '',
      project.summary,
      '',
      '## Problem',
      project.problem,
      '',
      ...(project.role ? ['## My Role', project.role, ''] : []),
      '## How It Works',
      ...project.highlights.map((item) => `- ${item}`),
      '',
      `Stack: ${project.stack.join(' · ')}`,
      ...(project.repoUrl ? [`Code:  ${project.repoUrl}`] : []),
      '',
    ]);
  }

  const skills: Record<string, FsNode> = {};
  for (const group of skillGroups) {
    skills[`${group.id}.txt`] = file([`# ${group.label}`, ...group.items.map((item) => `- ${item}`), '']);
  }

  return dir({
    'about.txt': file([
      `${profile.name}`,
      `${profile.role} · ${profile.currentRole}`,
      '',
      'Backend & DevOps Engineer working on retail and banking applications.',
      'I run controlled deployments, monitor live systems, and resolve',
      'production incidents down to the code. My next step is a full-time',
      'DevOps role.',
      '',
      `Based in:    ${profile.location}`,
      `Looking for: ${profile.lookingFor}`,
      `Learning:    ${profile.learning}`,
    ]),
    'contact.txt': file([
      `Email     ${profile.email}`,
      `LinkedIn  ${profile.links.linkedin}`,
      `GitHub    ${profile.links.github}`,
      `Meeting   ${profile.links.calendar}`,
    ]),
    experience: dir(experience),
    projects: dir(projectFiles),
    skills: dir(skills),
    '.bashrc': file([
      'export EDITOR=vim',
      'export PS1="\\u@\\h:\\w\\$ "',
      "alias ll='ls -la'",
      '# There is no spoon.',
    ]),
  });
}

const COMMANDS: Record<string, string> = {
  help: 'Show this help',
  ls: 'List directory contents (-a, -l)',
  ll: 'Alias for ls -la',
  cd: 'Change directory',
  pwd: 'Print working directory',
  cat: 'Print file contents (supports *)',
  tree: 'Show the directory tree',
  neofetch: 'Show system information',
  whoami: 'Print the current user',
  echo: 'Print text',
  date: 'Print the date',
  uname: 'Print the system name (-a for details)',
  hostname: 'Print the host name',
  history: 'Show the command history',
  clear: 'Clear the screen (Ctrl+L)',
  sudo: 'Run a command as root',
  exit: 'Leave the session',
};

export class TerminalShell {
  private readonly root: DirNode = dir({ home: dir({ [USER]: buildHome() }) });
  private cwd: string[] = ['home', USER];
  private previousCwd: string[] = ['home', USER];
  readonly history: string[] = [];

  constructor(private readonly now: () => Date = () => new Date()) {}

  /** Path shown in the prompt, with the home directory shortened to ~. */
  get promptPath(): string {
    const path = '/' + this.cwd.join('/');
    return path === HOME ? '~' : path.startsWith(HOME + '/') ? '~' + path.slice(HOME.length) : path;
  }

  motd(): Line[] {
    return [
      plain('Welcome to PortfolioOS 22.04 LTS (GNU/Linux 6.8.0-matrix x86_64)'),
      plain(''),
      [{ text: ' * Type ' }, { text: 'help', tone: 'hi' }, { text: ' to see all commands, or use the buttons below.' }],
      [{ text: ' * Press ' }, { text: 'Tab', tone: 'hi' }, { text: ' to autocomplete and ' }, { text: '↑/↓', tone: 'hi' }, { text: ' to browse the history.' }],
      plain(''),
      [{ text: `Last login: ${this.formatDate(this.now())} from 127.0.0.1`, tone: 'dim' }],
    ];
  }

  execute(input: string): ShellResult {
    const line = input.trim();
    if (!line) {
      return { output: [] };
    }
    this.history.push(line);

    const [rawName, ...args] = line.split(/\s+/);
    const name = rawName.toLowerCase();
    switch (name) {
      case 'help':
        return { output: this.help() };
      case 'ls':
        return { output: this.ls(args) };
      case 'll':
        return { output: this.ls(['-la', ...args]) };
      case 'cd':
        return { output: this.cd(args[0]) };
      case 'pwd':
        return { output: [plain('/' + this.cwd.join('/'))] };
      case 'cat':
        return { output: this.cat(args) };
      case 'tree':
        return { output: this.tree(args[0]) };
      case 'neofetch':
        return { output: this.neofetch() };
      case 'whoami':
        return { output: [plain(USER)] };
      case 'echo':
        return { output: [plain(args.join(' ').replace(/^["']|["']$/g, '').replace(/\$USER/g, USER).replace(/\$HOME/g, HOME))] };
      case 'date':
        return { output: [plain(this.formatDate(this.now()))] };
      case 'uname':
        return {
          output: [plain(args.includes('-a') ? `Linux ${HOST} 6.8.0-matrix #1 SMP PREEMPT_DYNAMIC x86_64 GNU/Linux` : 'Linux')],
        };
      case 'hostname':
        return { output: [plain(HOST)] };
      case 'history':
        return {
          output: this.history.map((entry, i) => [{ text: `${String(i + 1).padStart(5)}  `, tone: 'dim' as Tone }, { text: entry }]),
        };
      case 'clear':
        return { output: [], clear: true };
      case 'sudo':
        return { output: [error(`${USER} is not in the sudoers file. This incident will be reported.`)] };
      case 'exit':
      case 'logout':
        return { output: [plain('logout'), [{ text: 'There is no escape from the Matrix.', tone: 'hi' }]] };
      case 'rm':
      case 'mv':
      case 'touch':
      case 'mkdir':
      case 'vim':
      case 'nano':
        return { output: [error(`${name}: Read-only file system`)] };
      default:
        return { output: [error(`${rawName}: command not found`)] };
    }
  }

  /** Bash-style completion for the last word. Returns the new line and any candidates to list. */
  complete(input: string): { line: string; candidates: string[] } {
    const words = input.split(' ');
    const current = words[words.length - 1];
    const isCommand = words.length === 1;

    let options: { name: string; isDir: boolean }[];
    let prefix = '';
    let partial = current;

    if (isCommand) {
      options = Object.keys(COMMANDS).map((name) => ({ name, isDir: false }));
    } else {
      const slash = current.lastIndexOf('/');
      prefix = slash >= 0 ? current.slice(0, slash + 1) : '';
      partial = slash >= 0 ? current.slice(slash + 1) : current;
      const node = this.resolve(prefix || '.');
      if (!node || node.kind !== 'dir') {
        return { line: input, candidates: [] };
      }
      const showHidden = partial.startsWith('.');
      options = Object.entries(node.children)
        .filter(([name]) => showHidden || !name.startsWith('.'))
        .map(([name, child]) => ({ name, isDir: child.kind === 'dir' }));
    }

    const matches = options.filter((option) => option.name.startsWith(partial));
    if (matches.length === 0) {
      return { line: input, candidates: [] };
    }

    const head = words.slice(0, -1).concat('').join(' ');
    if (matches.length === 1) {
      const [match] = matches;
      return { line: head + prefix + match.name + (match.isDir ? '/' : ' '), candidates: [] };
    }

    const common = matches.reduce((acc, { name }) => {
      let i = 0;
      while (i < acc.length && acc[i] === name[i]) i++;
      return acc.slice(0, i);
    }, matches[0].name);
    return {
      line: head + prefix + common,
      candidates: common.length > partial.length ? [] : matches.map((m) => m.name + (m.isDir ? '/' : '')),
    };
  }

  private help(): Line[] {
    return [
      plain('Available commands:'),
      ...Object.entries(COMMANDS).map(([name, description]) => [
        { text: `  ${name.padEnd(10)}`, tone: 'hi' as Tone },
        { text: description, tone: 'dim' as Tone },
      ]),
      plain(''),
      [{ text: 'Start with ' }, { text: 'neofetch', tone: 'hi' }, { text: ', ' }, { text: 'ls', tone: 'hi' }, { text: ' or ' }, { text: 'cat about.txt', tone: 'hi' }],
    ];
  }

  private ls(args: string[]): Line[] {
    const flags = args.filter((arg) => arg.startsWith('-')).join('');
    const showAll = flags.includes('a');
    const long = flags.includes('l');
    const targets = args.filter((arg) => !arg.startsWith('-'));
    const paths = targets.length > 0 ? targets : ['.'];
    const output: Line[] = [];

    paths.forEach((path, index) => {
      const node = this.resolve(path);
      if (!node) {
        output.push(error(`ls: cannot access '${path}': No such file or directory`));
        return;
      }
      if (node.kind === 'file') {
        output.push(plain(path));
        return;
      }
      if (paths.length > 1) {
        output.push([{ text: `${path}:` }]);
      }

      let entries = Object.entries(node.children).sort(([a], [b]) => a.replace(/^\./, '').localeCompare(b.replace(/^\./, '')));
      if (!showAll) {
        entries = entries.filter(([name]) => !name.startsWith('.'));
      }
      if (long) {
        output.push(plain(`total ${entries.length * 4}`));
        const stamp = this.lsStamp(this.now());
        for (const [name, child] of entries) {
          const isDir = child.kind === 'dir';
          const size = isDir ? 4096 : child.content.join('\n').length;
          output.push([
            { text: `${isDir ? 'drwxr-xr-x' : '-rw-r--r--'} 1 ${USER} ${USER} ${String(size).padStart(5)} ${stamp} `, tone: 'dim' },
            { text: name, tone: isDir ? 'dir' : undefined },
          ]);
        }
      } else {
        const line: Line = [];
        entries.forEach(([name, child], i) => {
          line.push({ text: name, tone: child.kind === 'dir' ? 'dir' : undefined });
          if (i < entries.length - 1) {
            line.push({ text: '  ' });
          }
        });
        if (line.length > 0) {
          output.push(line);
        }
      }
      if (paths.length > 1 && index < paths.length - 1) {
        output.push(plain(''));
      }
    });
    return output;
  }

  private cd(path: string | undefined): Line[] {
    if (path === '-') {
      [this.cwd, this.previousCwd] = [this.previousCwd, this.cwd];
      return [plain('/' + this.cwd.join('/'))];
    }
    const target = this.normalize(path ?? '~');
    const node = target ? this.nodeAt(target) : undefined;
    if (!target || !node) {
      return [error(`bash: cd: ${path}: No such file or directory`)];
    }
    if (node.kind !== 'dir') {
      return [error(`bash: cd: ${path}: Not a directory`)];
    }
    this.previousCwd = this.cwd;
    this.cwd = target;
    return [];
  }

  private cat(args: string[]): Line[] {
    if (args.length === 0) {
      return [error('cat: missing file operand')];
    }
    const output: Line[] = [];
    for (const arg of args.flatMap((a) => this.expandGlob(a))) {
      const node = this.resolve(arg);
      if (!node) {
        output.push(error(`cat: ${arg}: No such file or directory`));
      } else if (node.kind === 'dir') {
        output.push(error(`cat: ${arg}: Is a directory`));
      } else {
        output.push(...node.content.map((text) => (text.startsWith('#') ? [{ text, tone: 'hi' as Tone }] : plain(text))));
      }
    }
    return output;
  }

  private tree(path = '.'): Line[] {
    const node = this.resolve(path);
    if (!node || node.kind !== 'dir') {
      return [error(`${path} [error opening dir]`)];
    }
    const output: Line[] = [[{ text: path, tone: 'dir' }]];
    let dirs = 0;
    let files = 0;
    const walk = (current: DirNode, indent: string): void => {
      const entries = Object.entries(current.children).filter(([name]) => !name.startsWith('.'));
      entries.forEach(([name, child], i) => {
        const last = i === entries.length - 1;
        output.push([{ text: indent + (last ? '└── ' : '├── '), tone: 'dim' }, { text: name, tone: child.kind === 'dir' ? 'dir' : undefined }]);
        if (child.kind === 'dir') {
          dirs++;
          walk(child, indent + (last ? '    ' : '│   '));
        } else {
          files++;
        }
      });
    };
    walk(node, '');
    output.push(plain(''), plain(`${dirs} directories, ${files} files`));
    return output;
  }

  private neofetch(): Line[] {
    const stats = buildStats(this.now());
    const logo = [
      '  __  __ ___  ',
      ' |  \\/  / __| ',
      ' | |\\/| \\__ \\ ',
      ' |_|  |_|___/ ',
      '              ',
      '              ',
      '              ',
      '              ',
      '              ',
    ];
    const heading = `${profile.shortName}'s Portfolio`;
    const info: Line[] = [
      [{ text: heading, tone: 'hi' }],
      [{ text: '-'.repeat(heading.length), tone: 'dim' }],
      [{ text: 'Name: ', tone: 'hi' }, { text: profile.name }],
      [{ text: 'Role: ', tone: 'hi' }, { text: profile.role }],
      [{ text: 'Work: ', tone: 'hi' }, { text: profile.currentRole }],
      [{ text: 'Experience: ', tone: 'hi' }, { text: `${stats[0].value} Years` }],
      [{ text: 'Focus: ', tone: 'hi' }, { text: profile.focus }],
      [{ text: 'Stack: ', tone: 'hi' }, { text: 'AWS · Docker · CI/CD · Linux · Spring Boot' }],
      [{ text: 'Shell: ', tone: 'hi' }, { text: 'Bash 5.2' }],
    ];
    return logo.map((art, i) => [{ text: art, tone: 'dir' as Tone }, ...(info[i] ?? [])]);
  }

  private expandGlob(arg: string): string[] {
    if (!arg.includes('*')) {
      return [arg];
    }
    const slash = arg.lastIndexOf('/');
    const base = slash >= 0 ? arg.slice(0, slash + 1) : '';
    const pattern = new RegExp('^' + arg.slice(slash + 1).replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*') + '$');
    const node = this.resolve(base || '.');
    if (!node || node.kind !== 'dir') {
      return [arg];
    }
    const matches = Object.keys(node.children)
      .filter((name) => !name.startsWith('.') && pattern.test(name))
      .map((name) => base + name);
    return matches.length > 0 ? matches : [arg];
  }

  private resolve(path: string): FsNode | undefined {
    const parts = this.normalize(path);
    return parts ? this.nodeAt(parts) : undefined;
  }

  private normalize(path: string): string[] | undefined {
    let parts: string[];
    let rest = path;
    if (rest === '~' || rest.startsWith('~/')) {
      parts = ['home', USER];
      rest = rest.slice(1);
    } else if (rest.startsWith('/')) {
      parts = [];
    } else {
      parts = [...this.cwd];
    }
    for (const segment of rest.split('/')) {
      if (!segment || segment === '.') continue;
      if (segment === '..') {
        parts.pop();
      } else {
        parts.push(segment);
      }
    }
    return parts;
  }

  private nodeAt(parts: string[]): FsNode | undefined {
    let node: FsNode = this.root;
    for (const part of parts) {
      if (node.kind !== 'dir' || !(part in node.children)) {
        return undefined;
      }
      node = node.children[part];
    }
    return node;
  }

  private formatDate(date: Date): string {
    const day = date.toLocaleDateString('en-US', { weekday: 'short' });
    const month = date.toLocaleDateString('en-US', { month: 'short' });
    const time = date.toTimeString().slice(0, 8);
    return `${day} ${month} ${String(date.getDate()).padStart(2)} ${time} ${date.getFullYear()}`;
  }

  private lsStamp(date: Date): string {
    const month = date.toLocaleDateString('en-US', { month: 'short' });
    return `${month} ${String(date.getDate()).padStart(2)} ${date.toTimeString().slice(0, 5)}`;
  }
}

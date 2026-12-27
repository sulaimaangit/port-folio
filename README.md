# Muhammad Sulaimaan — Portfolio

A static Angular portfolio built with Angular 22. It includes selected projects, experience, education, skills, contact links, a prefilled hiring email, and a Google Calendar booking link.

## Run locally

Install dependencies once:

```powershell
npm install
```

Start the development server:

```powershell
npm start
```

Open `http://localhost:4200/` in your browser. Angular CLI serves the site and reloads it when source files change.

## Change the content

Most text, and every project, lives in `src/app/data/profile.ts`. A project with a `visual` is shown large, with an animated drawing from `src/app/components/project-visual`. The others appear under "More Projects". Set `repoUrl` to show the GitHub button.

For the resume button in the Contact section, put the PDF in `public/` and enter its name as `resume`. Leave it `null` to hide the button.

Run the tests with `npm test`.

## Production build

```powershell
npm run build
```

The built static site is written to `dist/`.

## Automatic hosting

The GitHub Actions workflow in `.github/workflows/deploy-pages.yml` tests, builds, and deploys the site to GitHub Pages whenever a commit is pushed to `main`. If a test fails, the old version stays online. The footer shows the commit and date of the live version. After the first workflow run, the site is available at:

<https://sulaimaangit.github.io/port-folio/>

In the repository settings, set **Pages → Build and deployment → Source** to **GitHub Actions** if it is not already selected. Each successful deployment updates the hosted site automatically.

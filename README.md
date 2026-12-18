# Filip Hyckenberg Backman — portfolio

A static website. No frameworks, packages, server or database required.

## Files
- `index.html`: landing page
- `about.html`: about me and CV
- `projects.html`: project library, filters, sorting and list/grid views
- `project.html`: individual project page
- `style.css`: all design and responsive layouts
- `projects-data.js`: project records, descriptions, categories, dates, images and optional repository links
- `projects.js` / `project-detail.js`: browser interactions
- `assets/`: project thumbnails, icon and CV
- `.nojekyll`: GitHub Pages serves the files unchanged

## Preview locally
Unzip the source and open a terminal in the folder containing index.html:
```bash
python3 -m http.server 8000
```
Then open http://localhost:8000. This Python command is only a local preview server; there is no Python backend.

## Add a project
Copy an entry in PROJECTS inside projects-data.js; use a unique id and a date in YYYY-MM format.
Put your thumbnail in assets/ and set image and imageAlt. Areas are picked up automatically.
Add repository: 'https://github.com/YOUR-USERNAME/YOUR-REPO' once a repository has been published. The project detail will show an Open GitHub repository link. Do not copy private course files or team work without permission.

## GitHub Pages
1. Create a GitHub repository (public with GitHub Free), ideally named YOUR-USERNAME.github.io for a personal website.
2. Upload the contents of this folder, not the folder itself, to the root of the main branch. Include assets/ and .nojekyll.
3. In repository Settings > Pages, choose Deploy from a branch, select main and / (root), then Save.
4. After the deployment succeeds, visit the URL shown in Pages settings. All site links are relative, so this also works as a project site.
5. Edit and commit files to update the site. Your custom domain can be configured later in Pages settings with DNS records at the registrar.

**Privacy:** The included CV is the user-supplied CV and contains contact information. Review it and the coursework/project files before publishing publicly.

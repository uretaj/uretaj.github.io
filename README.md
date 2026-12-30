# Jennifer Ureta — academic homepage

A standalone, mobile-friendly academic website written in original HTML and CSS.
No JavaScript, external fonts, Jekyll, server, or paid service is required.

## Preview locally
Unzip the website and double-click index.html. Keep style.css in the same folder.
Alternatively, open a terminal in the folder and run:
    python3 -m http.server 8000
Then visit http://localhost:8000.

## Personalise before publication

- Replace the JU initials with your own photo: put profile.jpg in assets/ and
  replace the initials element using the commented example in index.html.
- Put your final CV in assets/cv.pdf and uncomment its link.
- Uncomment and edit your public email, GitHub profile and ORCID links, if desired.
- Add the verified public URL of your LOOPIT repository in the featured project.
  The earlier suggested repository URL could not be verified, so there is no
  potentially broken public code link by default.
- Review project descriptions and manuscript status with collaborators before
  posting. No unpublished research figures or cohort results are included.
- Change the footer date whenever you update the site.
- The conference poster already links to its public abstract.

## Publish on GitHub Pages

1. Go to https://github.com/new and create a public repository named
   YOURUSERNAME.github.io (replace YOURUSERNAME with your GitHub username).
   Initialize it with a README so you have a main branch.
2. Open that repository. Choose Add file > Upload files.
3. Extract the zip locally and upload the contents (not the enclosing folder).
   Verify index.html and style.css appear directly at the repository root.
   Upload the assets folder if you have added a CV or portrait. The empty
   .nojekyll file is optional for this plain HTML site.
4. Commit changes to the main branch.
5. Open Settings > Pages. Under Build and deployment, choose Deploy from a branch.
   Select main and / (root), then Save.
6. Wait for the Pages deployment to finish in Actions. Your site should then be
   available at https://YOURUSERNAME.github.io/. Settings > Pages shows the URL.
7. To update the site, edit index.html or style.css in GitHub and commit again.

If you already created a YOURUSERNAME.github.io repository, use that repository
instead; back up any existing content first. Do not leave a CNAME file pointing
to someone else's domain.

Official documentation:
https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site

The layout is independently implemented. It was inspired by the profile-first,
research-list structure of https://alisawuffles.github.io/ but uses a distinct
colour palette, navigation and project arrangement. No source or imagery
from that site was used.

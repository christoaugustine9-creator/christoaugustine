# Portfolio website

## Folder structure
    portfolio/
    ├── index.html
    ├── css/style.css
    ├── js/script.js
    └── assets/        (placeholder images and resume.pdf)

## Run it
Unzip, keep the folders together, and double-click index.html. No installation needed.

## Customise
| What | Where |
|---|---|
| Name, college, intro, About text | index.html (search for the current text or `[`) |
| Photo | put photo.jpg in assets/, change `assets/profile.svg` in index.html |
| Resume | replace assets/resume.pdf with your own |
| GitHub / LinkedIn / project links | replace `href="#"` with the real URL |
| Email | index.html (Contact) and `const to` in script.js |
| Skills | delete unlearned `<li>` lines; set data-level to 1, 2 or 3 |
| Achievements | copy or delete an `<article class="card achievement">`; data-category is academic, programming, project, event, learning or leadership |
| Achievement proof | change that card's `<img src>`, and remove its "Sample placeholder" badge |
| Projects | edit a project card; change the status badge only when true |
| Certificates | edit title, issuer, date and `data-image` |
| Activities, Education | edit the `<li>` items in each timeline |
| Typing phrases | `phrases` in script.js |
| Colours | top of style.css |
| Supercar background | section 9 of style.css; car drawing is assets/supercar.svg |

Before publishing: search index.html for `[`, `Sample placeholder`, `href="#"` and `example.com`.

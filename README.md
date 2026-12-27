# Hongyu Gu

[Academic homepage](https://atom525.github.io/AgoniE-Gu/) · [Math Notes](https://atom525.github.io/AgoniE-Gu/#math-notes)

This site uses [Jekyll](https://jekyllrb.com/) and [AcadHomepage](https://github.com/RayeRen/acad-homepage.github.io/tree/2cc1577eeaf2f74dede6d016a70722dbd409ea2f). GitHub Pages builds the root of the `main` branch whenever a commit is pushed.

## Editing the site

| Content | File |
| --- | --- |
| Biography, news, awards, education, experience | [`_pages/about.md`](_pages/about.md) |
| Math Notes, course materials and external resources | [`_data/notes.yml`](_data/notes.yml) |
| Publication records and manuscript status | [`_data/publications.yml`](_data/publications.yml) |
| Profile, email, GitHub account, site address | [`_config.yml`](_config.yml) |
| Avatar | [`images/avatar.jpg`](images/avatar.jpg) |
| Section links | [`_data/navigation.yml`](_data/navigation.yml) |
| Responsive layout and typography | [`_sass/_profile.scss`](_sass/_profile.scss) |

Use section IDs that match the navigation anchors. For a new paper, copy a record in the appropriate bibliography list and retain the quotation marks around arXiv identifiers. The page automatically highlights the name in `author.name`.

## Math Notes

The catalogue is part of the homepage. Each record in `_data/notes.yml` has a stable six-character `id`, a title and optional author and search tags. Courses and other websites are listed under `links`.

Verified PDFs are stored in a private Cloudflare R2 bucket under `notes/<id>.pdf`. The read-only Worker serves the files listed in its catalogue. After checking the public download and byte ranges, add the ID, page count and file size to `_data/note_files.yml`. The reader uses the original EasyLink for IDs awaiting migration. Keep storage credentials and PDF backups outside this repository.

Opening a file displays it on the current page using a local copy of [Mozilla PDF.js](https://mozilla.github.io/pdf.js/) loaded on demand. Use the arrow buttons or keyboard to browse pages, enter a page number to jump, or zoom in on formulas. The Download link retrieves the original file.

## Local preview

With [Ruby and Bundler](https://jekyllrb.com/docs/installation/) installed, run these commands from the project root. On Windows, use RubyInstaller with Devkit.

```sh
bundle config set --local path vendor/bundle
bundle install
bundle exec jekyll serve --host 127.0.0.1
```

Open [the local preview](http://127.0.0.1:4000/AgoniE-Gu/). Restart the preview after changing `_config.yml`. Keep `baseurl` set to `/AgoniE-Gu` so that images and styles load from the project site.

## Publishing

```sh
git add _pages/about.md _data/publications.yml
git commit -m "Update research and publications"
git push origin main
```

Add any other edited files explicitly before committing. Check the [Pages build](https://github.com/atom525/AgoniE-Gu/actions) after a push.

## Credits

The inline reader uses PDF.js 5.7.284 under the [Apache License 2.0](assets/pdfjs/LICENSE). Font, character mapping and decoder licenses are included with their respective files.

Adapted from Yi Ren’s [AcadHomepage](https://github.com/RayeRen/acad-homepage.github.io) under the [MIT License](LICENSE), with the compact publication list inspired by [Yuechun Sun’s homepage](https://etha-sun.github.io/). The template draws on [academicpages](https://github.com/academicpages/academicpages.github.io) and [Minimal Mistakes](https://github.com/mmistakes/minimal-mistakes). The bundled [Font Awesome Free fonts](assets/fonts/LICENSE.txt) have their own license.

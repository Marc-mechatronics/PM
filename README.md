# NileFresh · Project Scope presentation

Team 1 (Scope) · Project Management · Helwan National University.
A cinematic 3D walk through the NileFresh UHT milk and juice plant (Three.js), 33 slides, 8 presenters.

## View it
- **Online:** the Streamlit app (see the repo's About link).
- **Offline:** open `NileFresh_Scope_Presentation.html` in Chrome or Edge. It is one file and needs no internet.

Controls: `→` / `Space` next · `←` back · `1`–`8` jump to a presenter · `F` full screen · `N` speaker notes · `?` help.

## Edit and rebuild
Slide text is in `presentation/src/slides.js` (presenter names and codes are in the `TEAM` array at the top).

```
node presentation/build.js     # writes NileFresh_Scope_Presentation.html
streamlit run streamlit_app.py # local preview in Streamlit
```

## Deploy on Streamlit Community Cloud
1. Push this repo to GitHub.
2. Go to <https://share.streamlit.io>, click **Create app**, pick this repo, branch `main`, main file `streamlit_app.py`.
3. Deploy, then share the `*.streamlit.app` link.

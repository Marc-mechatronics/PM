"""NileFresh · Team 1 (Scope) · 3D presentation, hosted with Streamlit.

The whole deck is one self-contained HTML file (Three.js is inlined), so this
app just embeds it full-screen. Click inside the slide once, then use the
arrow keys / Space to move; press F for full screen, ? for all controls.
"""
from pathlib import Path

import streamlit as st
import streamlit.components.v1 as components

st.set_page_config(page_title="NileFresh · Project Scope", page_icon="🥛", layout="wide",
                   initial_sidebar_state="collapsed")

# Remove Streamlit's padding/header so the deck fills the window.
st.markdown(
    """
    <style>
      header[data-testid="stHeader"], footer, #MainMenu {display: none !important;}
      .block-container {padding: 0 !important; max-width: 100% !important;}
      iframe {border: 0; display: block;}
    </style>
    """,
    unsafe_allow_html=True,
)

html = (Path(__file__).parent / "NileFresh_Scope_Presentation.html").read_text(encoding="utf-8")
components.html(html, height=900, scrolling=False)
st.caption("Click the slide, then use → / ← (or Space) to navigate · F = full screen · ? = help · "
           "Best on a laptop in Chrome or Edge.")

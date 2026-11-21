from gettext import GNUTranslations
from pathlib import Path
from typing import Any, cast
from flask import Blueprint, current_app, jsonify, request, session

i18n_bp = Blueprint("i18n", __name__)

SUPPORTED_LOCALES = ("en", "ka")


def _load_catalog(lang: str) -> dict[str, str]:
    translations_root = Path(current_app.root_path).parent / "translations"
    mo_path = translations_root / lang / "LC_MESSAGES" / "messages.mo"
    if not mo_path.exists():
        return {}

    with mo_path.open("rb") as f:
        gnu = GNUTranslations(f)

    raw_catalog = cast(dict[Any, Any], getattr(gnu, "_catalog", {}))
    catalog: dict[str, str] = {}
    for msgid, msgstr in raw_catalog.items():
        if isinstance(msgid, str) and isinstance(msgstr, str) and msgid and msgstr:
            catalog[msgid] = msgstr

    return catalog


@i18n_bp.get("/catalog")
def get_i18n_catalog():
    lang = (request.args.get("lang") or session.get("lang") or "en").lower()
    if lang not in SUPPORTED_LOCALES:
        lang = "en"

    session["lang"] = lang
    return jsonify({
        "locale": lang,
        "messages": _load_catalog(lang),
    })
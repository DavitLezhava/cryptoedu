translations folders

run 1. for ubuntu: {
python extract_keys.py && pybabel update -i translations/messages.pot -d translations -l ka && pybabel compile -d translations
} and for windows: {
    python extract_keys.py; pybabel update -i translations/messages.pot -d translations -l ka; pybabel compile -d translations
}
# Open translations/ka/LC_MESSAGES/messages.po and translate new words.

run 1. again
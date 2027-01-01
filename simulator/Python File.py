import re
from pathlib import Path

JS_FILES = [
    "js/config.js",
    "js/profiles.js",
    "js/i18n/ru.js",
    "js/i18n/en.js",
    "js/engine.js",
    "js/charts.js",
    "js/main.js",
]

CSS_FILE = "css/style.css"
HTML_TEMPLATE = "index.html"
OUTPUT_FILE = "simulator_standalone.html"


def clean_js_module(code: str) -> str:
    lines = code.splitlines()
    cleaned_lines = []
    for line in lines:
        # Пропускаем строки импорта
        if re.match(r'^\s*import\s+.*\s+from\s+[\'"][^\'"]+[\'"];?\s*$', line):
            continue
        # Убираем export перед объявлениями
        line = re.sub(r'^\s*export\s+(?=(const|let|var|function|class)\b)', '', line)
        cleaned_lines.append(line)
    return "\n".join(cleaned_lines).strip()


def build():
    base_dir = Path(__file__).resolve().parent
    print(f"Рабочая папка: {base_dir}")

    html_path = base_dir / HTML_TEMPLATE
    css_path = base_dir / CSS_FILE

    if not html_path.exists():
        print(f"ОШИБКА: Не найден файл {html_path}")
        return
    if not css_path.exists():
        print(f"ОШИБКА: Не найден файл {css_path}")
        return

    html = html_path.read_text(encoding="utf-8")
    css = css_path.read_text(encoding="utf-8")

    # Защитный перехватчик ошибок для удобной отладки в браузере
    error_catcher = """
window.onerror = function(msg, url, line, col) {
  const banner = document.getElementById('status-banner');
  if (banner) {
    banner.style.display = 'block';
    banner.style.background = '#7f1d1d';
    banner.style.color = '#fecaca';
    banner.textContent = 'Ошибка скрипта (строка ' + line + '): ' + msg;
  }
};
""".strip()

    bundled_js_parts = [error_catcher]

    for rel_path in JS_FILES:
        file_path = base_dir / rel_path
        if not file_path.exists():
            print(f"ОШИБКА: Не найден модуль {file_path}")
            return
        raw_js = file_path.read_text(encoding="utf-8")
        cleaned = clean_js_module(raw_js)
        bundled_js_parts.append(f"// === {rel_path} ===\n{cleaned}")
        print(f"  + Добавлен: {rel_path} ({len(cleaned)} симв.)")

    full_js = "\n\n".join(bundled_js_parts)

    # Вставка CSS через обычную замену строки (без regex-ловушек)
    css_tag = '<link rel="stylesheet" href="css/style.css">'
    if css_tag in html:
        html = html.replace(css_tag, f"<style>\n{css}\n</style>")
    else:
        print("ПРЕДУПРЕЖДЕНИЕ: Тег подключения CSS не найден в index.html")

    # Вставка JS через обычную замену строки (без regex-ловушек с обратным слэшем \n)
    js_tag = '<script type="module" src="js/main.js"></script>'
    if js_tag in html:
        html = html.replace(js_tag, f"<script>\n{full_js}\n</script>")
    else:
        print("ПРЕДУПРЕЖДЕНИЕ: Тег <script type=\"module\" src=\"js/main.js\"></script> не найден в index.html")

    out_path = base_dir / OUTPUT_FILE
    out_path.write_text(html, encoding="utf-8")
    print(f"\nУСПЕШНО! Итоговый файл создан: {out_path}")


if __name__ == "__main__":
    build()


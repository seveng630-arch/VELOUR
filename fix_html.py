import re
path = "index.html"
with open(path, "r", encoding="utf-8") as f:
    html = f.read()
html = re.sub(r"\s*<motion-spacer></motion-spacer>\s*", "\n", html)
html = html.replace("        </h3>\n      </motion-spacer>\n      </div>", "        </div>\n      </div>")
html = html.replace(
    '          <article class="benefit-card spotlight-card reveal-up" data-i18n="benefits.b6">Atmosphere You Can Almost Feel — Smooth, restrained motion choreography tailored to your physical space.</article>\n        </h3>',
    '          <article class="benefit-card spotlight-card reveal-up" data-i18n="benefits.b6">Atmosphere You Can Almost Feel — Smooth, restrained motion choreography tailored to your physical space.</article>\n        </div>',
)
html = html.replace("          </motion-spacer>\n        </div>", "          </div>\n        </div>")
html = html.replace("            </motion-spacer>\n            <div class=\"form-group\">", "            </div>\n            <div class=\"form-group\">")
with open(path, "w", encoding="utf-8") as f:
    f.write(html)
print("ok")

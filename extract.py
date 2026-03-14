import re
import base64
import os

html_file = r'c:\Users\divya\Downloads\Manga\mangalearn_enhanced.html'
output_dir = r'c:\Users\divya\Downloads\Manga\mangalearn\assets\images'

with open(html_file, 'r', encoding='utf-8') as f:
    content = f.read()

# Regular expression to match all base64 encoded src images
pattern = r'src=\"(data:image/(png|jpeg|jpg);base64,([^\"]*))\"'
matches = re.finditer(pattern, content)

image_count = 0
for match in matches:
    full_src = match.group(1)
    ext = match.group(2).replace('jpeg', 'jpg')
    base64_data = match.group(3)
    
    image_count += 1
    filename = f'image_{image_count}.{ext}'
    filepath = os.path.join(output_dir, filename)
    
    with open(filepath, 'wb') as f_out:
        f_out.write(base64.b64decode(base64_data))
        
    print(f'Saved to {filepath}')
    content = content.replace(f'src=\"{full_src}\"', f'src=\"assets/images/{filename}\"')
    
pattern = r"src='(data:image/(png|jpeg|jpg);base64,([^']*))'"
matches = re.finditer(pattern, content)

for match in matches:
    full_src = match.group(1)
    ext = match.group(2).replace('jpeg', 'jpg')
    base64_data = match.group(3)
    
    image_count += 1
    filename = f'image_{image_count}.{ext}'
    filepath = os.path.join(output_dir, filename)
    
    with open(filepath, 'wb') as f_out:
        f_out.write(base64.b64decode(base64_data))
        
    print(f'Saved to {filepath}')
    content = content.replace(f"src='{full_src}'", f'src="assets/images/{filename}"')

print(f'Total {image_count} images extracted.')

# Remove <style> blocks
content = re.sub(r'<style>.*?</style>', '', content, flags=re.DOTALL)

# Remove the <script> block at the end that contains our JS
content = re.sub(r'<script>\s*// ===== Custom Cursor =====.*?</script>', '', content, flags=re.DOTALL)

# Add external CSS and JS links into the <head> section
head_injection = """
  <!-- External CSS Components -->
  <link rel="stylesheet" href="css/main.css">
"""
content = content.replace('</head>', head_injection + '</head>')

# Add JS script just before </body>
body_injection = """
  <!-- External JS -->
  <script src="js/main.js"></script>
"""
content = content.replace('</body>', body_injection + '</body>')

# Write the modified content to index.html
index_path = r'c:\Users\divya\Downloads\Manga\mangalearn\index.html'
with open(index_path, 'w', encoding='utf-8') as f:
    f.write(content)

print(f'index.html updated successfully.')

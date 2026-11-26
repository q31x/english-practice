from pathlib import Path
import shutil
root=Path(__file__).resolve().parents[1];dest=root/'pages'
if dest.exists():shutil.rmtree(dest)
shutil.copytree(root/'dist',dest,ignore=shutil.ignore_patterns('server'))
(dest/'.nojekyll').touch()
print('Static Pages artifact:',dest)

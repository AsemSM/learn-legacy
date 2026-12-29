c=$1
python -P tools/build.py net343 --only $c --out _build/qa/$c.html > _build/qa/b_$c.txt 2>&1 || { echo "BUILD FAIL $c"; tail -3 _build/qa/b_$c.txt; exit; }
python -P tests/test_figures.py _build/qa/$c.html > _build/qa/t_$c.txt 2>&1
python -P _build/qa/audit.py $c phone --nosheet > _build/qa/s_${c}_phone.txt 2>&1
python -P _build/qa/audit.py $c dark --nosheet > _build/qa/s_${c}_dark.txt 2>&1
echo "== $c $(tail -1 _build/qa/t_$c.txt)"; grep -hE 'REM|PAGE|: |ERR \[.|Error' _build/qa/s_${c}_phone.txt _build/qa/s_${c}_dark.txt | grep -v 'nt-disp' | cut -c1-230

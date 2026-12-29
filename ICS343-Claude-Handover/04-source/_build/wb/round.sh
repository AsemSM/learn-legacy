# round.sh N : build, shoot work look at both sizes in parallel, sheets
cd "C:/Users/Asems/OneDrive/Desktop/University/ICS343-Claude-Handover/ICS343-Claude-Handover/04-source"; export PYTHONIOENCODING=utf-8
for k in 1 2 3 4 5; do r=$(python -P tools/build.py net343 --out _build/wb/index.html 2>&1 | tail -1); echo "$r" | cut -c1-200; case "$r" in built*) break;; esac; sleep 12; done; case "$r" in built*) ;; *) exit 1;; esac
O=_build/wb/s$1; python -P _build/wb/shoot.py _build/wb/index.html $O work dark all d & python -P _build/wb/shoot.py _build/wb/index.html $O work dark all m & wait
A=(home text figure table key check practice question set tutor notebook figure2)
python -P _build/wb/sheet.py $O-d1.png 2 950 $(printf "$O/%s-d.png " "${A[@]:0:6}"); python -P _build/wb/sheet.py $O-d2.png 2 950 $(printf "$O/%s-d.png " "${A[@]:6:6}"); python -P _build/wb/sheet.py $O-m.png 6 320 $(printf "$O/%s-m.png " "${A[@]}")

python -P _build/wb/sheet.py $O-x.png 3 640 $(printf "$O/%s-d.png " open notes mock chapters peek mid) ; python -P _build/wb/sheet.py $O-xm.png 6 320 $(printf "$O/%s-m.png " open notes mock chapters peek mid)

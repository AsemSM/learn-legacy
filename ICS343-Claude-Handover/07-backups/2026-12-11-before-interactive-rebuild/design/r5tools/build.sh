set -e
cd /home/claude/design
python3 merge.py ../ch4/ch4.tpl.html ../ch4 /tmp/ch4m.html && python3 build.py /tmp/ch4m.html ../ch4/ics343-ch4-lans.html
python3 merge.py ../ch6/ch6.tpl.html ../ch6 /tmp/ch6m.html && python3 build.py /tmp/ch6m.html ../ch6/ics343-ch6-devices-vlans.html
grep -c "round 5" ../ch4/ics343-ch4-lans.html ../ch6/ics343-ch6-devices-vlans.html

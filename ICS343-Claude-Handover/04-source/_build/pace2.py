import re,glob
src=open('_build/merge.py',encoding='utf-8').read();exec(src[:src.index("merge('ch6','part-key'")])
# leftovers
sub('ch7/content.js',"The fare class of a booking needs two columns to decide it. '+","'+") 
sub('ch7/content.js',"' flies in three different classes, and the three people on '","' flies in three classes, and the three people on '")
sub('ch7/content.js',"' sit in different classes, so you must know both:'","' sit in three, so the fare class needs both columns to decide it:'")
sub('ch7/content.js',"Then find columns that depend on anything else. '+","'+")
sub('ch7/content.js',". <b>The information that was lost is which phone belongs to which doctor</b>, although no value was deleted.",", so <b>we no longer know which phone belongs to which doctor</b>.")
sub('ch8b/content.js',"' is worded as a negative, so read it slowly. <b>0 means unique</b>, as","' is worded as a negative: <b>0 means unique</b>, as")
sub('ch9a/content.js',"Machines fail, and thousands of people use the same rows at once. So how does a database keep","So how does a database keep")
sub('ch9a/content.js',"does it give each user a result","does it give each of thousands of users a result")
sub('ch9a/content.js',"and then the next. All are isolated, but it is slow, because everybody waits.","and then the next, which is safe but slow.")
sub('ch9a/content.js',"Full isolation makes transactions wait, but a report with rough numbers may prefer to be fast. So SQL","Full isolation makes transactions wait, so SQL")
t=rd('ch9b/content.js');t,n=re.subn(r"The word (<b>)?SESSION(</b>)? decides how long the level counts\. (A ('\+ch9b_t\('session'[^)]*\)\+')?|A )",r"\3",t);assert n<=1;print('session',n);wr('ch9b/content.js',t)
merge('ch6','many-one','fk-required','Where the foreign key goes, and when it is required',[
"'Each flight arrives at one airport, and each airport has many arriving flights, which is a '+ch6_t('many-one')+' relationship.'",
"'If each airport row stored its flights, the cell for Riyadh would have to hold '+ch6_l('three values','c:Airport.FlightNumber')+', and a cell holds one. A flight row needs only one airport. So <b>the foreign key goes in the table on the many side</b>, the one beside the crow’s foot, and points to the one side.'",
"'It is named after the key it points to, with an optional prefix from the relationship: '+ch6_c('ArrivalAirportCode','c:Flight.ArrivalAirportCode')+'. The prefix is needed when a second line, for the departure, gives Flight a second foreign key, DepartureAirportCode.'",
"'Whether it is required depends on the minimum in '+ch6_l('the marks beside Airport','m:ArrivesAt.b')+'. Two bars mean a flight always has an airport, so the foreign key gets R. A circle means it may have none, so the column may be NULL and gets no letter.'",
"'Now press the minimum mark '+ch6_l('beside Flight','m:ArrivesAt.a')+', the one behind the crow’s foot. The tables do not change, because they cannot object to an airport with no flights. So <b>only the minimum mark beside the table the arrow points to has an effect.</b>'"],
"ch6_f('manyone')",'ch6_manyone','Foreign key on the many side. The minimum beside the table pointed to decides R, and the other leaves no trace.')
sub('ch6/widgets.js',"ch6_D.stack(ch6_h('manyone'),[{kind:'bridge',er:ch6_ARR,show:['tables']}","ch6_D.stack(ch6_h('manyone'),[{kind:'bridge',er:ch6_ARR,edit:['ArrivesAt.br','ArrivesAt.ar'],show:['tables']}")
merge('ch7','depends','rows-cannot-prove','Which column decides which?',[
"'The airline gives each passenger number to one person, so the number settles the name. The book says that PassengerName '+ch7_t('depends on','functional dependence')+' PassengerNumber, and writes it with an arrow that starts at the column that decides:'",
"ch7_d('PassengerNumber','PassengerName')",
"'This '+ch7_t('functional dependence')+' means that <b>each value on the left goes with at most one value on the right.</b>'",
"'The direction matters. Fare class decides the boarding zone, because First always goes with 1, Economy with 3 and Business with 3. But '+ch7_l('zone 3','val:BoardingZoneNumber=3')+' goes with both Economy and Business, so the zone does not decide the class.'",
"'<b>Rows can disprove an arrow, but never prove one.</b> In these five rows each name goes with only one number, so the name seems to decide the number. Add a second Mary Hutcher, and that arrow breaks. A dependence is about every row there will ever be, so it comes from a <b>business rule</b>, such as “each student receives one letter grade in a course”. In an exam, take the arrows from the sentence above the table, not from its rows.'"],
"ch7_f('depends')",'ch7_depends','B → A is read “A depends on B” or “B decides A”: each B value goes with at most one A value.')
sub('ch7/widgets.js',"'BoardingZoneNumber -> FareClass'],open:1})","'BoardingZoneNumber -> FareClass','PassengerName -> PassengerNumber'],open:1,add:{row:['910','Mary Hutcher','AZ312','Economy','3'],button:'Add a second Mary Hutcher'}})")
M={'ch6':{'fk-required':'many-one'},'ch7':{'rows-cannot-prove':'depends'}}
for f in glob.glob('courses/db321/**/*.js*',recursive=True):
    f=f.replace('\\','/')
    if 'ids.lock' in f or '_tools' in f or '_src' in f or 'ids.lock' in f: continue
    t=open(f,encoding='utf-8',newline='').read();o=t
    for c,d in M.items():
        for a,b in d.items():
            t=re.sub(r'''(["'])%s([:/])%s\1'''%(c,a),lambda m:m[1]+c+m[2]+b+m[1],t)
    if t!=o:print('links',f);open(f,'w',encoding='utf-8',newline='').write(t)
for f,k,v in (('ch7/tutor.js','ch7_depends','Booking with four arrows to test. PassengerName to PassengerNumber holds in the five rows, until a second Mary Hutcher with number 910 is added and breaks it.'),('ch6/tutor.js','ch6_manyone','Flight ArrivesAt Airport. The minimum beside Airport switches R on ArrivalAirportCode, the minimum beside Flight changes nothing. Below, rows with the key on either side.')):
    t=rd(f);t,n=re.subn(r'("%s":\s*)"(?:[^"\\]|\\.)*"'%k,lambda m:m[1]+'"'+v+'"',t);print(k,n);wr(f,t)
g='courses/db321/_tools/merge_gate.js'

"""Past-final matching questions become recall: the student types the term (2026-12-21, his request: 'this is what the test will be about').
Run after build_finals.py, from 04-source."""
import json,re,glob
A={'packet sniffing':['packet sniffing','sniffing','snooping','packet snooping','sniffer'],
 'IP spoofing':['IP spoofing','spoofing','IP address spoofing','address spoofing'],
 'Attenuation.':['attenuation'],
 'bandwidth of a nonperiodic signal':['bandwidth of a nonperiodic signal','bandwidth of a non periodic signal','bandwidth','nonperiodic bandwidth'],
 'Thermal noise':['thermal noise','thermal','Johnson noise'],
 '2D Parity Check':['2D parity check','2D parity','two-dimensional parity','two dimensional parity check','2-D parity check'],
 'Forward Error Correction (FEC)':['forward error correction','FEC','forward error correction (FEC)'],
 'prefix length':['prefix length','prefix','network prefix length','n'],
 'Tunneling':['tunneling','tunnelling','multicast tunneling'],
 'IGMP':['IGMP','Internet Group Management Protocol']}
TXT=lambda a:{'label':'Your answer','ans':A[a],'norm':'text'}
B18=[('Sr. 1: This random access protocol was improved with the addition of a procedure that forces the station to sense the medium before transmitting.',['CSMA','carrier sense multiple access']),
 ('Sr. 2: This protocol works with topologies in which one device is designated as a primary station and the other devices are secondary stations.',['polling']),
 ('Sr. 3: (figure) A layer split into a data link control sublayer and a media access control sublayer.',['data-link layer','data link layer','DLL','data-link layer of a broadcast link']),
 ('Sr. 4: There is no need for defining the boundaries of the frames. The size itself can be used as a delimiter.',['fixed-size framing','fixed size framing','fixed-size','fixed size frames']),
 ('Sr. 5: A special character is added to the data section of the frame when there is a character with the same pattern as the flag or the special character.',['ESC','escape','escape character','escape byte','ESC character']),
 ('Sr. 6: To guarantee the detection of s errors, the d<sub>min</sub> in the block code must be equal to s + 1.',['minimum Hamming distance','minimum distance','dmin','Hamming distance']),
 ('Sr. 7: In this protocol each station is assigned a unique code, which is a sequence of numbers called chips.',['CDMA','code division multiple access']),
 ('Sr. 8: In this protocol the stations share the bandwidth of the channel in time.',['TDMA','time division multiple access']),
 ('Sr. 9: Is an 8-bit pattern that is added to the beginning and the end of a frame to separate it from the next and previous frames.',['flag','flag byte']),
 ('Sr. 10: (figure) The bits 01000100010000 11 are sent, and several neighbouring bits arrive changed.',['burst error','burst'])]
A83=[('The layer responsible for routing the packet from its source to the destination.',['network layer','network']),
 ('A network-layer service in which all the packets in the message follow the same nodes, and the packets arrive in order at the destination.',['virtual-circuit','virtual circuit','virtual-circuit approach','virtual-circuit network','connection-oriented']),
 ('The time a packet waits in input and output queues in a router.',['queuing delay','queueing delay','queuing','queueing']),
 ('The number of bits passing through a point in a network in a second.',['throughput','bit rate','data rate']),
 ('When a signal, simple or composite, travels through a medium, it loses some of its energy in overcoming the resistance of the medium.',['attenuation'])]
n=0
for p in glob.glob('courses/net343/*/finals.js'):
    L=open(p,encoding='utf-8').read().split('\n');ch=False
    for k,line in enumerate(L):
        if not line.startswith('{"id"'):continue
        end=',' if line.rstrip().endswith(',') else '';o=json.loads(line.rstrip().rstrip(','))
        if o['kind']=='mcq' and 'Match the correct answer' in o['prompt']:
            right=o['o'][o['a']]
            o['prompt']=o['prompt'].replace('Match the correct answer.','Write the term that matches.',1)
            o['parts']=[{'label':'Your answer','num':float(right)}] if re.fullmatch(r'\d+',right) else [TXT(right)]
            o['kind']='fill';o['form']='Original: matching (here you type the term)';o.pop('o');o.pop('a');o.pop('miss',None)
        elif o['id'] in ('F241-B18','F232-A83'):
            T=B18 if o['id']=='F241-B18' else A83
            o['parts']=[{'label':d,'ans':a,'norm':'text'} for d,a in T];o['kind']='fill';o['form']='Original: matching (here you type each term)'
            o['prompt']=re.sub(r'In the last column.*?answer\.','Type the term for each one.',o['prompt'])
            o['prompt']=re.sub(r'Sr\. 1:.*?(</p>)',r'\1',o['prompt'],flags=re.S);o['prompt']=re.sub(r'<table class="plain fx-tab.*?</table>','',o['prompt'],flags=re.S)
            o.pop('model',None)
        else:continue
        L[k]=json.dumps(o,ensure_ascii=False)+end;n+=1;ch=True
    if ch:open(p,'w',encoding='utf-8',newline='\n').write('\n'.join(L))
print('converted',n)

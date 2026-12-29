/* ICS 321 Chapter 8A: figures. Numbers and drawing: systems/db-store (README there). */
var ch8a_S=K.use('db-store');
if(!document.getElementById('ch8a-css')){var ch8a_st=document.createElement('style');ch8a_st.id='ch8a-css';ch8a_st.textContent='.ch8a-fig{min-width:0}';document.head.appendChild(ch8a_st)}
function ch8a_go(id,kind,o){return function(){var h=document.getElementById('ch8a-'+id);if(h)ch8a_S.figure(h,Object.assign({kind:kind},o||{}))}}
Object.assign(AFTER,{
ch8a_start:ch8a_go('start','wait'),
ch8a_media:ch8a_go('media','media'),
ch8a_units:ch8a_go('units','units'),
ch8a_row:ch8a_go('row','block',{cases:[{label:'30 byte rows',row:30,show:['8033','American Airlines','5:05','ORD','SFO']},{label:'1.5 KB rows',row:1536,show:['Moby Dick','Herman Melville','Call me Ishmael. Some years ago ...']},{label:'36 bytes with a link',row:36,show:['Moby Dick','Herman Melville'],away:'Call me Ishmael. Some years ago ...'}]}),
ch8a_link:ch8a_go('link','block',{link:true}),
ch8a_layout:ch8a_go('layout','layout'),
ch8a_heap:ch8a_go('heap','heap'),
ch8a_sorted:ch8a_go('sorted','sorted'),
ch8a_split:ch8a_go('split','split',{values:['14','552','906','941'],insert:'666',cap:4,noun:'table block',show:{'14':'Lufthansa','552':'Aer Lingus','666':'United Airlines','906':'Air India','941':'American Airlines'}}),
ch8a_hash:ch8a_go('hash','hash',{buckets:[10],find:'1107',add:[]}),
ch8a_deep:ch8a_go('deep','hash',{buckets:[5,10],find:'799'}),
ch8a_cluster:ch8a_go('cluster','cluster'),
ch8a_choose:ch8a_go('choose','compare'),
ch8a_index:ch8a_go('index','index',{per:12,find:'HKG'}),
ch8a_dense:ch8a_go('dense','index',{views:['sparse','dense'],find:'LAX'}),
ch8a_names:ch8a_go('names','names'),
ch8a_change:ch8a_go('change','split'),
ch8a_scan:ch8a_go('scan','plan'),
ch8a_count:ch8a_go('count','cost',{show:['table','index'],row:false,rate:1e8}),
ch8a_binary:ch8a_go('binary','binary',{find:'DUB'}),
ch8a_halve:ch8a_go('halve','halve')
});

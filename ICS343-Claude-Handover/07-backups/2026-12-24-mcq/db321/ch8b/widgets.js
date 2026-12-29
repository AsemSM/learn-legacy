/* ICS 321 Chapter 8B: figures. Numbers and drawing: systems/db-store (README there). */
var ch8b_S=K.use('db-store');
if(!document.getElementById('ch8b-css')){var ch8b_st=document.createElement('style');ch8b_st.id='ch8b-css';ch8b_st.textContent='.ch8b-fig{min-width:0}.ch8b-fig+.ch8b-fig{margin-top:26px;padding-top:24px;border-top:1px solid var(--fk-hair)}';document.head.appendChild(ch8b_st)}
function ch8b_go(id,kind,o){return function(){var h=document.getElementById('ch8b-'+id);if(h)ch8b_S.figure(h,Object.assign({kind:kind},o||{}))}}
Object.assign(AFTER,{
ch8b_start:ch8b_go('start','cost',{show:['binary','multi'],row:false}),
ch8b_multi:ch8b_go('multi','tree',{find:'FRA'}),
ch8b_levels:ch8b_go('levels','levels',{rows:1e7,tryRows:[1e6,1e7,1e9],tryFan:[400,100]}),
ch8b_few:ch8b_go('few','levels',{rows:1e6,tryRows:[1e6,1e9],tryFan:[400,100],perTable:20}),
ch8b_cost:ch8b_go('cost','cost',{rows:1e7,rowBytes:100,entry:10,blockBytes:4000}),
ch8b_memory:ch8b_go('memory','tree',{cap:3,memory:true,finds:['FRA','THR or VAA']}),
ch8b_grow:function(){ch8b_go('grow','grow',{insert:'FSK'})();ch8b_go('balanced','balanced')()},
ch8b_balanced:ch8b_go('balanced','balanced'),
ch8b_btree:ch8b_go('btree','tree',{views:['b+','b'],find:'MIN',unique:true}),
ch8b_physical:ch8b_go('physical','physical'),
ch8b_create:ch8b_go('create','showindex',{example:'create',cell:[1,'Key_name']}),
ch8b_show:ch8b_go('show','showindex'),
ch8b_explain:ch8b_go('explain','explain'),
ch8b_type:ch8b_go('type','explain',{example:'type',cell:[0,'select_type']}),
ch8b_tuning:ch8b_go('tuning','explain',{example:'tuning',cell:[0,'rows']}),
ch8b_lab:ch8b_go('lab','explain',{example:'lab',cell:[0,'key']}),
ch8b_qexplain:ch8b_go('qexplain','explain',{ask:true,rows:[{select_type:'SIMPLE',table:'Orders',type:'ALL',possible_keys:'CityNameIndex',key:'NULL',ref:'NULL',rows:'20000',filtered:'85.00'}]})
});

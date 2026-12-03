import{D as e,E as t,_ as n,f as r,i,k as a,m as o,n as s,t as c,u as l,y as u}from"./index-CWGc1MRF.js";import{t as d}from"./devices-DFAYOHJ3.js";var f={class:`detail`},p={class:`header`},m={class:`message`},h=c(o({__name:`Detail`,setup(o){let c=s(),h=d(),{transformerRoom1:g,transformerRoom2:_,transformerRoom4:v,connected:y}=i(h),b=t({id:0,room:``,caption:``,drawer:``}),x=t();b.value=window.history.state,x.value=b.value.room==`transformerRoom1`?g:b.value.room==`transformerRoom2`?_:v,n(()=>{y.value||h.initMQTT()});let S=()=>{let e=`
  ${b.value.caption}
  柜号drawer=${b.value.drawer}
  地址id=${b.value.id}
  倍率ratio=${x.value?.value?.[b.value.id]?.electricity?.CT1??``}/${x.value?.value?.[b.value.id]?.electricity?.CT2??``}
  A相电压ua=${x.value?.value?.[b.value.id]?.voltage?.ua??``}
  B相电压ub=${x.value?.value?.[b.value.id]?.voltage?.ub??``}
  C相电压uc=${x.value?.value?.[b.value.id]?.voltage?.uc??``}
  A相电流ia=${x.value?.value?.[b.value.id]?.electricity?.ia??``}
  B相电流ib=${x.value?.value?.[b.value.id]?.electricity?.ib??``}
  C相电流ic=${x.value?.value?.[b.value.id]?.electricity?.ic??``}
  平均电流iavg=${x.value?.value?.[b.value.id]?.electricity?.iavg??``}
  N相电流in=${x.value?.value?.[b.value.id]?.electricity?.in??``}
  有功正向电能Ep_imp=${x.value?.value?.[b.value.id]?.energy?.Ep_imp??``}
  有功反向电能Ep_exp=${x.value?.value?.[b.value.id]?.energy?.Ep_exp??``}
  无功正向电能Eq_imp=${x.value?.value?.[b.value.id]?.energy?.Eq_imp??``}
  无功反向电能Eq_exp=${x.value?.value?.[b.value.id]?.energy?.Eq_exp??``}
  发送时间date=${x.value?.value?.date??``}`;navigator.clipboard.writeText(e).then(()=>{alert(`已复制到剪贴板`)}).catch(e=>{console.error(`复制失败:`,e),alert(`复制失败，请手动复制`)})};return(t,n)=>(u(),r(`div`,f,[l(`div`,p,[l(`button`,{onClick:n[0]||=(...t)=>e(c).back&&e(c).back(...t)},`←`),l(`h3`,null,a(b.value.caption),1),l(`button`,{onClick:S},`复制`)]),l(`div`,m,[l(`p`,null,`柜号drawer=`+a(b.value.drawer),1),l(`p`,null,`地址id=`+a(b.value.id),1),l(`p`,null,`倍率ratio=`+a(x.value?.value?.[b.value.id]?.electricity?.CT1??``)+`/`+a(x.value?.value?.[b.value.id]?.electricity?.CT2??``),1),l(`p`,null,`A相电压ua=`+a(x.value?.value?.[b.value.id]?.voltage?.ua??``),1),l(`p`,null,`B相电压ub=`+a(x.value?.value?.[b.value.id]?.voltage?.ub??``),1),l(`p`,null,`C相电压uc=`+a(x.value?.value?.[b.value.id]?.voltage?.uc??``),1),l(`p`,null,`A相电流ia=`+a(x.value?.value?.[b.value.id]?.electricity?.ia??``),1),l(`p`,null,`B相电流ib=`+a(x.value?.value?.[b.value.id]?.electricity?.ib??``),1),l(`p`,null,`C相电流ic=`+a(x.value?.value?.[b.value.id]?.electricity?.ic??``),1),l(`p`,null,`平均电流iavg=`+a(x.value?.value?.[b.value.id]?.electricity?.iavg??``),1),l(`p`,null,`N相电流in=`+a(x.value?.value?.[b.value.id]?.electricity?.in??``),1),l(`p`,null,`有功正向电能Ep_imp=`+a(x.value?.value?.[b.value.id]?.energy?.Ep_imp??``),1),l(`p`,null,`有功反向电能Ep_exp=`+a(x.value?.value?.[b.value.id]?.energy?.Ep_exp??``),1),l(`p`,null,`无功正向电能Eq_imp=`+a(x.value?.value?.[b.value.id]?.energy?.Eq_imp??``),1),l(`p`,null,`无功反向电能Eq_exp=`+a(x.value?.value?.[b.value.id]?.energy?.Eq_exp??``),1),l(`p`,null,`发送时间date=`+a(x.value?.value?.date??``),1)])]))}}),[[`__scopeId`,`data-v-46aaac26`]]);export{h as default};
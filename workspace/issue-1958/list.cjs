const {nodes}=require('./cg.cjs');
for(const o of nodes.values())for(const r of o.reads){const t=r.txt;
 if(/Graphql/.test(r.fn)||/(issues|pulls|issuesPath|bodyPath|\bpath\b|labelsPath|sub_issues|parent)|"(issue|pr)", *"(view|list)"|viewArgs/.test(t))console.log(o.file+':'+r.l,o.name,'|',t)}

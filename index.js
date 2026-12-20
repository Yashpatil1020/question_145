var lowestCommonAncestor = function(root, p, q) {
    let parent=new Map();
    var buildParent=function(root,par,parent){
        if(root===null){
            return;
        }
        parent.set(root,par);
        buildParent(root.left,root,parent);
        buildParent(root.right,root,parent)
    }
    buildParent(root,null,parent)
    let ancestors=new Set();
    while(p!==null){
        ancestors.add(p);
        p=parent.get(p);
    }
    while(!ancestors.has(q)){
        q=parent.get(q);  
    }
    return q;
};
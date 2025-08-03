let dropDown = document.getElementsByClassName('dropdown')[0]
dropDown.addEventListener('click', toggleView)
dropDown.datahide = "false"

function toggleView(e){
    let children = e.currentTarget.children
    if (e.currentTarget.attributes[1].value=="true"){
    for (i=0;i<children.length;i++){
            children[i].style.display = 'block'}
        e.currentTarget.attributes[1].value="false"}

    else if (e.currentTarget.attributes[1].value=="false"){
        for(i=0;i<children.length;i++){
            children[i].style.display = 'none'}
            e.currentTarget.attributes[1].value="true"};
}
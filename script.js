// 页面加载完成后执行
window.onload = function() {
    // 只有打开首页，才弹出心情选择框
    if(window.location.href.indexOf("index.html") !== -1){
        document.getElementById("moodModal").style.display = "flex";
    }
}

// 选择心情后关闭弹窗
function selectMood(mood) {
    alert("已选择：" + mood + "，为你推荐专属穿搭！");
    document.getElementById("moodModal").style.display = "none";
}
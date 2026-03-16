import { ElNotification } from "element-plus";
import { ElMessageBox } from 'element-plus'
import nprogress from 'nprogress'
/**
 * 消息提示
 */
export function toast(message = "登录成功", type = "success", dangerouslyUseHTMLString = false) {
    ElNotification({
        message,
        type,
        dangerouslyUseHTMLString,
        duration: 3000
    });
}

export function showModal(content = "提示内容", type = "warning", title = "提示") {
    return ElMessageBox.confirm(
        content,
        title,
        {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: type,
        }
    )
}

export function showPrompt(message, value = "") {
    return ElMessageBox.prompt(message, '', {
        confirmButtonText: '确认',
        cancelButtonText: '取消',
        inputValue: value
    })
}


//显示全屏加载
export function showFullLoading() {
    nprogress.start();
}

//隐藏全屏加载
export function hideFullLoading() {
    nprogress.done();
}

// query 参数格式化
export function queryParams(query) {
    let q = []
    for (const key in query) {
        if (query[key]) {
            q.push(`${key}=${encodeURIComponent(query[key])}`)
        }
    }
    let requestUrl = q.join("&")
    requestUrl = requestUrl ? ("?" + requestUrl) : ""
    return requestUrl
}

export function useArrayMoveUp(arr,index) {
    swapArrayItem(arr,index,index-1)
}

export function useArrayMoveDown(arr,index) {
    swapArrayItem(arr,index,index+1 )
}

function swapArrayItem(arr,index1,index2) {
    arr[index1] = arr.splice(index2,1,arr[index1])[0]
    return arr
} 


export function cartesianProductOf() { 
    return Array.prototype.reduce.call(arguments, function(a, b) { 
        var ret = []; 
        a.forEach(function(a) { 
            b.forEach(function(b) { 
                ret.push(a.concat(b)); 
            }); 
        }); 
        return ret; 
    }, [[]]);
}
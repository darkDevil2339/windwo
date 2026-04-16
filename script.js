let zcounter = 10;
function isJSON(str) {
    try {
        JSON.parse(str);
        return true;
    } catch (e) {
        return false;
    }
}
startwindow = document.querySelector('.startwin');
startbutton = document.querySelector('.startb');
startbutton.addEventListener('click', function () {
    if (startwindow.style.display === 'block') {
        startwindow.style.display = 'none';
    } else {
        startwindow.style.display = 'block';
    }
});
document.querySelector('body').addEventListener('click', function (e) {
    if (!startwindow.contains(e.target) && !startbutton.contains(e.target)) {
        startwindow.style.display = 'none';
    }
});
document.querySelectorAll('.startwin ul li').forEach(function (el) {
    el.addEventListener('click', function () {
        const filexplorer = document.querySelector('.filexplore');
        filexplorer.style.backgroundColor = 'rgba(255, 255, 255, 0.1)';
        filexplorer.style.boxShadow = '0 2px 5px rgba(0, 0, 0, 0.3)';
        const filexwin = document.querySelector('.filexwin');
        filexwin.style.display = 'block';
        filexwin.style.zIndex = ++zcounter;
        displayContent(el.textContent.trim());
    });
});
new_desktop = document.querySelector('.new_desktop');
container = document.querySelector('.new_desk');
new_desktop.addEventListener('click', function () {
    if (container.style.display === 'block') {
        container.style.display = 'none';
    } else {
        container.style.display = 'block';
    }
});
explore_title = document.querySelector('.filexwin .title');
explore_minimize = document.querySelector('.filexwin .minimize');
explore_maximize = document.querySelector('.filexwin .maximize');
explore_maximize.addEventListener('click', function () {
    const filexwin = document.querySelector('.filexwin');
    if (filexwin.style.width === '100%' && filexwin.style.height === '100%') {
        filexwin.style.width = '50%';
        filexwin.style.height = '65%';
        filexwin.style.backgroundColor = 'rgb(0 48 119 / 49%)';
        filexwin.style.position = 'fixed';
        filexwin.style.bottom = '60px';
        filexwin.style.left = '350px';
        filexwin.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.3)';
        filexwin.style.borderRadius = '5px';
        filexwin.style.top = 'none';
    } else {
        filexwin.style.width = '100%';
        filexwin.style.height = '100%';
        filexwin.style.left = '0';
        filexwin.style.top = '0';
        filexwin.style.transform = 'none';
    }
});
explore_close = document.querySelector('.filexwin .close');
explore_close.addEventListener('click', function () {
    const filexwin = document.querySelector('.filexwin');
    filexwin.style.display = 'none';
    const filexplorer = document.querySelector('.filexplore');
    filexplorer.style.backgroundColor = 'rgba(255, 255, 255, 0%)';
    filexplorer.style.boxShadow = '0 2px 5px rgba(0, 0, 0, 0%)';
});
explore_minimize.addEventListener('click', function () {
    const filexwin = document.querySelector('.filexwin');
    if (filexwin.style.display === 'none') {
        filexwin.style.display = 'block';
    } else {
        filexwin.style.display = 'none';
        filexplorer = document.querySelector('.filexplore');
        filexplorer.style.backgroundColor = 'rgba(255, 255, 255, 0.1)';
        filexplorer.style.boxShadow = '0 2px 5px rgba(0, 0, 0, 0.3)';
    }
});
document.querySelectorAll('.filexplore , #filexplore').forEach(function (el) {
    el.addEventListener('click', function () {
        const filexwin = document.querySelector('.filexwin');
        if (filexwin.style.display === 'block') {
            filexwin.style.display = 'none';

        } else {
            filexwin.style.display = 'block';
            filexplorer = document.querySelector('.filexplore');
            filexplorer.style.backgroundColor = 'rgba(255, 255, 255, 0.1)';
            filexplorer.style.boxShadow = '0 2px 5px rgba(0, 0, 0, 0.3)';
            desk = document.querySelector('#filexcontent0');
            desk.style.backgroundColor = 'rgba(255, 255, 255, 0.1)';
            desk.style.boxShadow = '0 2px 5px rgba(0, 0, 0, 0.3)';
            notepadwin = document.querySelector('.notepadwin');
            displayContent('Desktop');
            filexwin.addEventListener('click', function () {
                filexwin.style.zIndex = ++zcounter;
            });
        }
    });
});
explore_title.addEventListener('mousedown', function () {
    const filexwin = document.querySelector('.filexwin');
    let offsetX, offsetY;
    filexwin.addEventListener('mousedown', function (e) {
        offsetX = e.clientX - filexwin.getBoundingClientRect().left;
        offsetY = e.clientY - filexwin.getBoundingClientRect().top;
        document.addEventListener('mousemove', moveWindow);
        document.addEventListener('mouseup', function () {
            document.removeEventListener('mousemove', moveWindow);
        });
    });

    function moveWindow(e) {
        filexwin.style.left = (e.clientX - offsetX) + 'px';
        filexwin.style.top = (e.clientY - offsetY) + 'px';
    }
});
document.querySelectorAll('.notepad, #notepad').forEach(function (el) {
    el.addEventListener('click', function () {
        const notepadwin = document.querySelector('.notepadwin');
        if (notepadwin.style.display === 'block') {
            notepadwin.style.display = 'none';
            notepadwin.style.zIndex = "0"
        } else {
            notepadwin.style.display = 'block';

            el.style.backgroundColor = 'rgba(255, 255, 255, 0.1)';
            el.style.boxShadow = '0 2px 5px rgba(0, 0, 0, 0.3)';
            filexwin = document.querySelector('.filexwin');
            notepadwin.addEventListener('click', function () {
                notepadwin.style.zIndex = ++zcounter
            });
        }
    });
});
notepad_title = document.querySelector('.notepadwin .title');
notepad_minimize = document.querySelector('.notepadwin .minimize');
notepad_maximize = document.querySelector('.notepadwin .maximize');
notepad_maximize.addEventListener('click', function () {
    const notepadwin = document.querySelector('.notepadwin');
    if (notepadwin.style.width === '100%' && notepadwin.style.height === '100%') {
        notepadwin.style.width = '50%';
        notepadwin.style.height = '65%';
        notepadwin.style.backgroundColor = 'rgb(0 48 119 / 49%)';
        notepadwin.style.position = 'fixed';
        notepadwin.style.bottom = '60px';
        notepadwin.style.left = '350px';
        notepadwin.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.3)';
        notepadwin.style.borderRadius = '5px';
        notepadwin.style.top = 'none';
    } else {
        notepadwin.style.width = '100%';
        notepadwin.style.height = '100%';
        notepadwin.style.left = '0';
        notepadwin.style.top = '0';
        notepadwin.style.transform = 'none';
    }
});
notepad_close = document.querySelector('.notepadwin .close');
notepad_close.addEventListener('click', function () {
    const notepadwin = document.querySelector('.notepadwin');
    notepadwin.style.display = 'none';
    const notepad = document.querySelector('.notepad');
    notepad.style.backgroundColor = 'rgba(255, 255, 255, 0%)';
    notepad.style.boxShadow = '0 2px 5px rgba(0, 0, 0, 0%)';
});
notepad_minimize.addEventListener('click', function () {
    const notepadwin = document.querySelector('.notepadwin');
    if (notepadwin.style.display === 'none') {
        notepadwin.style.display = 'block';
    } else {
        notepadwin.style.display = 'none';
        notepad = document.querySelector('.notepad');
        notepad.style.backgroundColor = 'rgba(255, 255, 255, 0.1)';
        notepad.style.boxShadow = '0 2px 5px rgba(0, 0, 0, 0.3)';
    }
});
notepad_title.addEventListener('mousedown', function () {
    const notepadwin = document.querySelector('.notepadwin');
    let offsetX, offsetY;
    notepadwin.addEventListener('mousedown', function (e) {
        offsetX = e.clientX - notepadwin.getBoundingClientRect().left;
        offsetY = e.clientY - notepadwin.getBoundingClientRect().top;
        document.addEventListener('mousemove', moveWindow);
        document.addEventListener('mouseup', function () {
            document.removeEventListener('mousemove', moveWindow);
        });
    });

    function moveWindow(e) {
        notepadwin.style.left = (e.clientX - offsetX) + 'px';
        notepadwin.style.top = (e.clientY - offsetY) + 'px';
    }
});
function openwindow() {
    const openwin = document.querySelector('.openwin');
    if (openwin.style.display === 'block') {
        openwin.style.display = 'none';
    } else {
        openwin.style.display = 'block';
        document.querySelector('.openwin').addEventListener('click', function () {
            const open = document.querySelector('.openwin');
            displayContent('Desktop');
            open.style.zIndex = ++zcounter;
        });
    }
}
document.querySelector('.openwin .close').addEventListener('click', function () {
    const openwin = document.querySelector('.openwin');
    openwin.style.display = 'none';
});
document.querySelector('.openwin .maximize').addEventListener('click', function () {
    const openwin = document.querySelector('.openwin');
    if (openwin.style.width === '100%' && openwin.style.height === '100%') {
        openwin.style.width = '50%';
        openwin.style.height = '65%';
        openwin.style.backgroundColor = 'rgb(0 48 119 / 49%)';
        openwin.style.position = 'fixed';
        openwin.style.bottom = '60px';
        openwin.style.left = '350px';
        openwin.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.3)';
        openwin.style.borderRadius = '5px';
        openwin.style.top = 'none';
    } else {
        openwin.style.width = '100%';
        openwin.style.height = '100%';
        openwin.style.left = '0';
        openwin.style.top = '0';
        openwin.style.transform = 'none';
    }
});
document.querySelector('.openwin .title').addEventListener('mousedown', function () {
    const openwin = document.querySelector('.openwin');
    let offsetX, offsetY;
    openwin.addEventListener('mousedown', function (e) {
        offsetX = e.clientX - openwin.getBoundingClientRect().left;
        offsetY = e.clientY - openwin.getBoundingClientRect().top;
        document.addEventListener('mousemove', moveWindow);
        document.addEventListener('mouseup', function () {
            document.removeEventListener('mousemove', moveWindow);
        });
    });

    function moveWindow(e) {
        openwin.style.left = (e.clientX - offsetX) + 'px';
        openwin.style.top = (e.clientY - offsetY) + 'px';
    }
});

function displayContent(contentPath) {
    const contentDiv = document.querySelector('.content');
    fetch('http://localhost:5000/showfile?foldername=' + encodeURIComponent(contentPath), { method: 'POST' })
        .then(response => response.json())
        .then(data => {

            contentDiv.innerHTML = '';
            const filenames = Object.keys(data);
            filenames.forEach(filename => {
                if (filename === 'error') {
                    contentDiv.innerHTML = `<p></p>`;
                    return;
                } else {

                    const fileDiv = document.createElement('span');
                    fileDiv.className = 'file_item';

                    fileDiv.textContent = filename;
                    fileDiv.addEventListener('click', function () {
                        const fileContent = data[filename];
                        if (typeof fileContent === 'object' && fileContent !== null && !Array.isArray(fileContent)) {
                            displayContent(filename);
                        } else {
                            contentnotepad = document.querySelector('.notepadwin');
                            contentnotepad.style.display = 'block';
                            notepadwins = document.querySelector('.notepadwin');
                            notepadwins.style.display = 'block';
                            notepadwins.style.zIndex = ++zcounter;
                            contentnotepad.querySelector('.title').innerHTML = `<span>${filename}</span>`;
                            contentnotepad.querySelector('.notepad_textarea').value = fileContent || '';
                        }
                    });
                    fileDiv.addEventListener('contextmenu', function (e) {
                        e.preventDefault();
                        const contextMenu = document.createElement('div');
                        contextMenu.className = 'context-menu';
                        contextMenu.innerHTML = `
                            <ul>
                                <li>Open</li>
                                <li>Delete</li>
                                <li>Rename</li>
                            </ul>`;
                        document.body.appendChild(contextMenu);
                        contextMenu.style.left = `${e.pageX}px`;
                        contextMenu.style.top = `${e.pageY}px`;
                        document.addEventListener('click', function () {
                            contextMenu.remove();
                        }, { once: true });
                    });
                    fileDiv.addEventListener('mouseover', function () {
                        fileDiv.style.backgroundColor = 'rgba(0, 0, 0, 0.1)';
                        fileDiv.style.boxShadow = '0 2px 5px rgba(0, 0, 0, 0.2)';
                    });
                    fileDiv.addEventListener('mouseout', function () {
                        fileDiv.style.backgroundColor = '';
                        fileDiv.style.boxShadow = '';
                    });

                    contentDiv.appendChild(fileDiv);
                }
            });
            if (filenames.length === 0) {
                contentDiv.innerHTML = '<p></p>';
            }
        })
        .catch(error => console.error('Error fetching filesystem data:', error));
}


function getNestedValue(obj, path) {
    return path.split('.').reduce((acc, part) => acc && acc[part], obj);
}

const filecontentul = document.querySelectorAll('.filexcontentul');
filecontentul.forEach(ul => {
    ul.addEventListener('click', function (event) {
        const clickedElement = event.target;
        console.log(clickedElement.id);
        if (!clickedElement.id) return;

        const filexplorer = document.querySelector('.filexplore');
        filexplorer.style.backgroundColor = 'rgba(255, 255, 255, 0.1)';
        filexplorer.style.boxShadow = '0 2px 5px rgba(0, 0, 0, 0.3)';

        const desk = document.querySelector('#filexcontent0');
        desk.style.backgroundColor = 'rgba(255, 255, 255, 0.1)';
        desk.style.boxShadow = '0 2px 5px rgba(0, 0, 0, 0.3)';

        displayContent(clickedElement.id);
    });


    filecontentul.addEventListener('mouseover', function (event) {
        const target = event.target;
        if (target.tagName === 'LI' || target.dataset.type === 'file') {
            target.style.backgroundColor = 'rgba(0, 0, 0, 0.1)';
            target.style.boxShadow = '0 2px 5px rgba(0, 0, 0, 0.2)';
        }
    });

    filecontentul.addEventListener('mouseout', function (event) {
        const target = event.target;
        if (target.tagName === 'LI' || target.dataset.type === 'file') {
            target.style.backgroundColor = '';
            target.style.boxShadow = '';
        }
    });


    filecontentul.addEventListener('contextmenu', function (e) {
        e.preventDefault();

        const target = e.target;
        if (!target.id) return;

        const contextMenu = document.createElement('div');
        contextMenu.className = 'context-menu';
        contextMenu.innerHTML = `
        <ul>
            <li>Open</li>
            <li>Delete</li>
            <li>Rename</li>
        </ul>`;
        document.body.appendChild(contextMenu);
        contextMenu.style.position = 'absolute';
        contextMenu.style.left = `${e.pageX}px`;
        contextMenu.style.top = `${e.pageY}px`;


        document.addEventListener('click', () => contextMenu.remove(), { once: true });

    });
});
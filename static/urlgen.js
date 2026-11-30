(function() {
    function setup(id) {
        var inputEl = document.getElementById(id);
        var urlPre = document.getElementById(id + "-url");
        var acctPre = document.getElementById(id + "-acct");
        function onChange(ev) {
            setTimeout(function() {
                var value = encodeURIComponent(inputEl.value.replace(/^#/, ""));
                urlPre.innerText = value ?
                    "https://" + document.location.host + "/" + id + "/" + value :
                    "\n";
                acctPre.innerText = value ?
                    "@" + id + "-" + value + "@" + document.location.host :
                    "\n";
            }, 10);
        }
        inputEl.addEventListener('change', onChange);
        inputEl.addEventListener('keyup', onChange);
    }

    setup("tag");
    setup("instance");
})()

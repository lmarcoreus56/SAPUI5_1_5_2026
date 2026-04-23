sap.ui.define([], function() {
    "use strict"

    return {
        prettyDate : function (now, time) {
            var date = new Date(time || ""),
                diff = (((new Date(now)).getTime() - date.getTime()) / 1000 ),
                dayDiff = Math.floor(diff / 86400);
            
        console.log("date", date);
        console.log("diff", diff);
        console.log("dayDiff", dayDiff);
        
        if (isNaN(dayDiff) || dayDiff < 0 || dayDiff >= 3) {
            return;
        }

        var oResult = dayDiff === 0 && (
                                        diff < 60 && "just now"                               ||
                                        diff < 120 && "1 minute ago"                          ||
                                        diff < 3600 && Math.floor(diff / 600) + "minutes ago" ||
                                        diff < 7200 && "1 hour ago" ||
                                        diff < 86400 && Math.floor(diff / 3600) + "hours ago"    ) ||
                      dayDiff === 1 && "Yesterday"                                                 ||
                      dayDiff < 7 && dayDiff + " days ago"                                         ||
                      dayDiff < 31 && Math.cell(dayDiff / 7 ) + "weeks ago";

        console.log(oResult);
        return oResult;

        }
    }
})
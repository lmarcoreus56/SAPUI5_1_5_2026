sap.ui.define([
    "student/com/sap/training/advancedsapui5/project1/model/Formatter"
], function (Formatter){
    "use strict";

    QUnit.module("Formatter", {
        beforeEach: function () {
            this._formatter = Formatter;
            console.log(this._formatter);
        }
    })

    QUnit.test("Test the pretty date implementation", function(assert) {

        var now= "2026/04/23 22:25:00";
        
        assert.equal(this._formatter.prettyDate(now, "2026/04/23 22:25:00"), "just now");
        assert.equal(this._formatter.prettyDate(now, "2026/04/23 22:24:00"), "1 minute ago");
        assert.equal(this._formatter.prettyDate(now, "2026/04/23 22:22:00"), "3 minutes ago");
        assert.equal(this._formatter.prettyDate(now, "2026/04/23 21:25:00"), "1 hour ago");
        assert.equal(this._formatter.prettyDate(now, "2026/04/22 22:25:00"), "Yesterday");
        assert.equal(this._formatter.prettyDate(now, "2026/04/21 22:25:00"), "2 days ago");
        assert.equal(this._formatter.prettyDate(now, "2025/04/23 22:25:00"), undefined);
    });
})
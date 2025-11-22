 package com.example.calculator

import fi.iki.elonen.NanoHTTPD

class MyServer(port: Int) : NanoHTTPD(port) {

    override fun serve(session: IHTTPSession): Response {

        val html = """
            <html>
            <head>
              <title>Android Calculator Web Server</title>
            </head>
            <body>
              <h2>Calculator from Android App</h2>
              <p>Example Output: 2 + 2 = 4</p>
            </body>
            </html>
        """.trimIndent()

        return newFixedLengthResponse(
            Response.Status.OK,
            "text/html",
            html
        )
    }
}

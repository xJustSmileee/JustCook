package de.justcook.app

import android.annotation.SuppressLint
import android.app.Activity
import android.content.ContentValues
import android.content.Intent
import android.graphics.Color
import android.net.Uri
import android.os.Build
import android.os.Bundle
import android.provider.MediaStore
import android.view.View
import android.view.WindowInsets
import android.view.WindowManager
import android.webkit.JavascriptInterface
import android.webkit.ValueCallback
import android.webkit.WebChromeClient
import android.webkit.WebResourceRequest
import android.webkit.WebView
import android.webkit.WebViewClient
import android.widget.FrameLayout
import java.io.File
import java.io.FileOutputStream

class MainActivity : Activity() {
    private lateinit var web: WebView
    private lateinit var rahmen: FrameLayout
    @Volatile private var bereit = false
    @Volatile private var updateWartet = false
    private var ausUpdate = false
    private var auswahl: ValueCallback<Array<Uri>>? = null

    @SuppressLint("SetJavaScriptEnabled")
    override fun onCreate(b: Bundle?) {
        super.onCreate(b)
        if (Build.VERSION.SDK_INT >= 30) window.setDecorFitsSystemWindows(false)
        rahmen = FrameLayout(this)
        rahmen.setBackgroundColor(Color.parseColor("#140B05"))
        web = WebView(this)
        web.setBackgroundColor(Color.TRANSPARENT)
        web.overScrollMode = View.OVER_SCROLL_NEVER
        web.settings.javaScriptEnabled = true
        web.settings.domStorageEnabled = true
        web.settings.blockNetworkLoads = true // Die Oberfläche selbst darf nie ins Internet, nur Update.kt
        web.addJavascriptInterface(Bruecke(), "JustCookNative")
        web.webViewClient = object : WebViewClient() {
            override fun shouldOverrideUrlLoading(v: WebView, r: WebResourceRequest) = true
            override fun onPageFinished(v: WebView, url: String) {
                bereit = true
                // Startet ein Update nicht richtig, geht es mit der eingebauten Version weiter.
                if (ausUpdate) v.evaluateJavascript("typeof justcookBack") {
                    if (it != "\"function\"" && ausUpdate) { Update.verwerfen(this@MainActivity); seiteLaden() }
                }
            }
        }
        web.webChromeClient = object : WebChromeClient() {
            override fun onShowFileChooser(v: WebView, antwort: ValueCallback<Array<Uri>>, p: FileChooserParams): Boolean {
                auswahl?.onReceiveValue(null)
                auswahl = antwort
                val art = if (p.acceptTypes.any { it.startsWith("image") }) "image/*" else "*/*"
                return try {
                    @Suppress("DEPRECATION")
                    startActivityForResult(Intent(Intent.ACTION_GET_CONTENT).addCategory(Intent.CATEGORY_OPENABLE).setType(art)
                        .putExtra(Intent.EXTRA_ALLOW_MULTIPLE, p.mode == FileChooserParams.MODE_OPEN_MULTIPLE), 1)
                    true
                } catch (e: Exception) { auswahl = null; false }
            }
        }
        rahmen.addView(web)
        setContentView(rahmen)
        rahmen.setOnApplyWindowInsetsListener { v, i ->
            if (Build.VERSION.SDK_INT >= 30) {
                val s = i.getInsets(WindowInsets.Type.systemBars() or WindowInsets.Type.ime() or WindowInsets.Type.displayCutout())
                v.setPadding(s.left, s.top, s.right, s.bottom)
                WindowInsets.CONSUMED
            } else {
                @Suppress("DEPRECATION")
                v.setPadding(i.systemWindowInsetLeft, i.systemWindowInsetTop, i.systemWindowInsetRight, i.systemWindowInsetBottom)
                @Suppress("DEPRECATION")
                i.consumeSystemWindowInsets()
            }
        }
        seiteLaden()
    }

    private fun seiteLaden() {
        bereit = false
        updateWartet = false
        val neu = Update.gespeichert(this)
        ausUpdate = neu != null
        if (neu != null) web.loadDataWithBaseURL(START, neu, "text/html", "utf-8", null)
        else web.loadUrl(START)
    }

    private fun updateSuchen(vonHand: Boolean) {
        Thread {
            val s = Update.suchen(applicationContext, vonHand)
            if (s == "neu") updateWartet = true
            runOnUiThread {
                if (isDestroyed || !vonHand) return@runOnUiThread
                if (updateWartet) seiteLaden()
                else if (bereit) web.evaluateJavascript("justcookUpdate('" + s + "')", null)
            }
        }.start()
    }

    override fun onResume() {
        super.onResume()
        updateSuchen(false)
    }

    /** Ein geladenes Update wird erst übernommen, wenn die App im Hintergrund und kein Fenster offen ist. */
    override fun onStop() {
        super.onStop()
        if (updateWartet && bereit) web.evaluateJavascript("justcookFrei()") { if (it == "true" && updateWartet) seiteLaden() }
    }

    override fun onDestroy() {
        rahmen.removeAllViews()
        web.destroy()
        super.onDestroy()
    }

    @Deprecated("Einfacher Weg ohne Zusatzbibliothek")
    override fun onBackPressed() {
        web.evaluateJavascript("justcookBack()") { if (it != "true") moveTaskToBack(true) }
    }

    @Deprecated("Einfacher Weg ohne Zusatzbibliothek")
    override fun onActivityResult(code: Int, ergebnis: Int, daten: Intent?) {
        if (code != 1) return
        val mehrere = daten?.clipData
        val uris = if (mehrere != null) (0 until mehrere.itemCount).mapNotNull { mehrere.getItemAt(it).uri } else listOfNotNull(daten?.data)
        auswahl?.onReceiveValue(if (ergebnis == RESULT_OK && uris.isNotEmpty()) uris.toTypedArray() else null)
        auswahl = null
    }

    companion object { private const val START = "file:///android_asset/index.html" }

    inner class Bruecke {
        private val datei = File(filesDir, "daten.json")
        private val alt = File(filesDir, "daten_alt.json")
        private fun lesen(f: File): String = try { if (f.exists()) f.readText() else "" } catch (e: Exception) { "" }

        @JavascriptInterface fun laden(): String = lesen(datei)
        @JavascriptInterface fun ladenAlt(): String = lesen(alt)

        @JavascriptInterface fun speichern(j: String): Boolean = try {
            val neu = File(filesDir, "daten.neu")
            FileOutputStream(neu).use { it.write(j.toByteArray()); it.fd.sync() }
            if (datei.exists()) datei.copyTo(alt, true)
            neu.renameTo(datei)
        } catch (e: Exception) { false }

        @JavascriptInterface fun updateSuchen() = this@MainActivity.updateSuchen(true)

        /** Bildschirm bleibt an, solange man Schritt für Schritt kocht */
        @JavascriptInterface fun wach(an: Boolean) {
            runOnUiThread {
                if (an) window.addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON)
                else window.clearFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON)
            }
        }

        @JavascriptInterface fun farbe(f: String) {
            if (Regex("#[0-9a-fA-F]{6}").matches(f)) runOnUiThread { rahmen.setBackgroundColor(Color.parseColor(f)) }
        }

        @JavascriptInterface fun sichern(name: String, text: String): Boolean = try {
            val w = ContentValues().apply {
                put(MediaStore.MediaColumns.DISPLAY_NAME, name)
                put(MediaStore.MediaColumns.MIME_TYPE, "application/json")
                put(MediaStore.MediaColumns.RELATIVE_PATH, "Documents/JustCook")
            }
            val uri = contentResolver.insert(MediaStore.Files.getContentUri("external"), w)!!
            contentResolver.openOutputStream(uri)!!.use { it.write(text.toByteArray()) }
            true
        } catch (e: Exception) { false }
    }
}

package com.linkedinqr.widget;

import android.app.PendingIntent;
import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.graphics.Bitmap;
import android.net.Uri;
import android.widget.RemoteViews;

import com.google.zxing.BarcodeFormat;
import com.google.zxing.WriterException;
import com.journeyapps.barcodescanner.BarcodeEncoder;

public class LinkedinQRWidgetProvider extends AppWidgetProvider {
    private static final String PREFS_NAME = "LinkedinQRWidgetPrefs";
    private static final String KEY_LINKEDIN_URL = "linkedin_url";
    private static final String DEFAULT_URL = "https://linkedin.com";

    @Override
    public void onUpdate(Context context, AppWidgetManager appWidgetManager, int[] appWidgetIds) {
        for (int appWidgetId : appWidgetIds) {
            updateAppWidget(context, appWidgetManager, appWidgetId);
        }
    }

    public static void updateAppWidget(Context context, AppWidgetManager appWidgetManager, int appWidgetId) {
        SharedPreferences prefs = context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE);
        String linkedinUrl = prefs.getString(KEY_LINKEDIN_URL, DEFAULT_URL);

        RemoteViews views = new RemoteViews(context.getPackageName(), R.layout.widget_linkedin_qr);

        // Generate QR code bitmap
        try {
            BarcodeEncoder barcodeEncoder = new BarcodeEncoder();
            Bitmap bitmap = barcodeEncoder.encodeBitmap(linkedinUrl, BarcodeFormat.QR_CODE, 400, 400);
            views.setImageViewBitmap(R.id.qr_image, bitmap);
        } catch (WriterException e) {
            e.printStackTrace();
            // fallback: show app icon
            views.setImageViewResource(R.id.qr_image, R.mipmap.ic_launcher);
        }

        // Set up a click intent to open LinkedIn
        Intent intent = new Intent(Intent.ACTION_VIEW, Uri.parse(linkedinUrl));
        PendingIntent pendingIntent = PendingIntent.getActivity(context, 0, intent, PendingIntent.FLAG_IMMUTABLE);
        views.setOnClickPendingIntent(R.id.widget_container, pendingIntent);

        appWidgetManager.updateAppWidget(appWidgetId, views);
    }

    // Helper to update the LinkedIn URL in SharedPreferences
    public static void saveLinkedinUrl(Context context, String url) {
        SharedPreferences prefs = context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE);
        prefs.edit().putString(KEY_LINKEDIN_URL, url).apply();
    }
} 
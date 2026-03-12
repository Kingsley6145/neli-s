# Firebase Realtime Database Security Rules

## Current Rules (Should be in Firebase Console)

Go to Firebase Console → Realtime Database → Rules tab and use these rules:

```json
{
  "rules": {
    "conversations": {
      ".read": true,
      ".write": true,
      "$userId": {
        ".read": true,
        ".write": true,
        "messages": {
          ".read": true,
          ".write": true
        },
        "typing": {
          ".read": true,
          ".write": true
        }
      }
    }
  }
}
```

## Important Notes

- These rules allow **anyone** to read and write (for development/testing)
- For production, you should add authentication and restrict access
- Make sure to click **"Publish"** after updating rules

## How to Update Rules

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project: **Neli's Solution**
3. Click **Build** → **Realtime Database**
4. Click the **Rules** tab
5. Paste the rules above
6. Click **"Publish"**

## Testing Rules

If messages aren't showing, check:
1. Rules are published (not just saved)
2. Rules allow `.read: true` for conversations and messages
3. No syntax errors in the rules JSON

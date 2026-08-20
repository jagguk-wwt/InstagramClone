/**
 * Firestore Reshares Collection Schema
 * 
 * Since this is a Firestore-based application, this file documents the
 * database schema for reshares rather than providing SQL migration scripts.
 * 
 * Collection: /posts/{userId}/userPosts/{postId}/reshares
 * Purpose: Track who has reshared a specific post
 * 
 * Document ID: {resharerId}
 * Fields:
 *   - resharerId: string (UID of user who reshared)
 *   - originalPostId: string (ID of the original post)
 *   - originalCreatorId: string (UID of original post creator)
 *   - timestamp: timestamp (when reshare occurred)
 * 
 * Indexes Required:
 *   - resharerId (for querying user's reshares)
 *   - timestamp (for ordering reshares chronologically)
 * 
 * Security Rules:
 *   - Read: Authenticated users
 *   - Write: Only the resharer can create their own reshare document
 *   - Delete: Only the resharer can delete their own reshare
 * 
 * Collection: /posts/{userId}/userPosts/{postId}
 * Additional Field for Reshare Tracking:
 *   - resharesCount: number (default: 0)
 *     Incremented/decremented via Cloud Functions when reshares are added/removed
 * 
 * Reshared Posts Structure:
 * When a user reshares a post, a new post document is created in their userPosts:
 * /posts/{resharerId}/userPosts/{newPostId}
 * 
 * Additional Fields for Reshared Posts:
 *   - isReshare: boolean (true for reshared posts)
 *   - originalPostId: string (reference to original post)
 *   - originalCreatorId: string (UID of original creator)
 *   - originalCreatorName: string (display name of original creator)
 *   - originalCreatorImage: string (profile image URL of original creator)
 * 
 * Cloud Functions Required:
 *   - addReshare: Increment resharesCount when reshare document is created
 *   - removeReshare: Decrement resharesCount when reshare document is deleted
 */

// Firestore Security Rules (to be added to firestore_rules.txt)
const securityRules = `
// Reshares subcollection rules
match /posts/{userId}/userPosts/{postId}/reshares/{resharerId} {
  allow read: if request.auth != null;
  allow create: if request.auth != null && request.auth.uid == resharerId;
  allow delete: if request.auth != null && request.auth.uid == resharerId;
}
`;

// Example Cloud Function for reshare count tracking
const cloudFunction = `
exports.addReshare = functions.firestore.document('/posts/{creatorId}/userPosts/{postId}/reshares/{resharerId}')
    .onCreate((snap, context) => {
        return db
            .collection("posts")
            .doc(context.params.creatorId)
            .collection("userPosts")
            .doc(context.params.postId)
            .update({
                resharesCount: admin.firestore.FieldValue.increment(1)
            })
    });

exports.removeReshare = functions.firestore.document('/posts/{creatorId}/userPosts/{postId}/reshares/{resharerId}')
    .onDelete((snap, context) => {
        return db
            .collection('posts')
            .doc(context.params.creatorId)
            .collection('userPosts')
            .doc(context.params.postId)
            .update({
                resharesCount: admin.firestore.FieldValue.increment(-1)
            })
    });
`;

module.exports = {
    securityRules,
    cloudFunction
};

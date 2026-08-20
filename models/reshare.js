/**
 * Reshare Data Model
 * 
 * This model defines the structure for reshared posts in Firestore.
 * 
 * Collection Structure:
 * /posts/{userId}/userPosts/{postId}/reshares/{resharerId}
 * 
 * Fields:
 * - resharerId: string - UID of the user who reshared the post
 * - originalPostId: string - ID of the original post
 * - originalCreatorId: string - UID of the original post creator
 * - timestamp: Firestore Timestamp - When the reshare occurred
 * 
 * Additionally, reshared posts are stored as new posts:
 * /posts/{resharerId}/userPosts/{newPostId}
 * 
 * Fields for reshared post:
 * - type: number - Post type (0 for video, 1 for image)
 * - downloadURL: string - URL of the media
 * - caption: string - Original caption
 * - creation: Firestore Timestamp - When reshare was created
 * - likesCount: number - Number of likes (starts at 0)
 * - commentsCount: number - Number of comments (starts at 0)
 * - resharesCount: number - Number of reshares (starts at 0)
 * - isReshare: boolean - Flag indicating this is a reshared post
 * - originalPostId: string - ID of the original post
 * - originalCreatorId: string - UID of the original post creator
 * - originalCreatorName: string - Name of the original post creator
 * - originalCreatorImage: string - Profile image of the original creator
 */

const ReshareModel = {
    // Reshare tracking document
    reshareTracking: {
        resharerId: '',
        originalPostId: '',
        originalCreatorId: '',
        timestamp: null
    },
    
    // Reshared post document
    resharedPost: {
        type: 0,
        downloadURL: '',
        caption: '',
        creation: null,
        likesCount: 0,
        commentsCount: 0,
        resharesCount: 0,
        isReshare: true,
        originalPostId: '',
        originalCreatorId: '',
        originalCreatorName: '',
        originalCreatorImage: ''
    }
};

module.exports = ReshareModel;

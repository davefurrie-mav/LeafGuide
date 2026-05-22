
'use client';

import { useState, useMemo } from 'react';
import { useUser, useFirestore, useCollection } from '@/firebase';
import { collection, query, orderBy, addDoc, serverTimestamp, type Timestamp } from 'firebase/firestore';
import { GoogleAuthProvider, signInWithPopup, signOut } from 'firebase/auth';
import { useAuth } from '@/firebase/provider';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Loader2, MessageSquare, LogIn, LogOut, PlusCircle, Leaf, Calendar } from 'lucide-react';
import { format } from 'date-fns';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError, type SecurityRuleContext } from '@/firebase/errors';

interface ForumPost {
  id: string;
  title: string;
  content: string;
  authorName: string;
  authorUid: string;
  authorPhoto?: string;
  createdAt: Timestamp | null;
}

export default function ForumPage() {
  const { user, loading: authLoading } = useUser();
  const auth = useAuth();
  const db = useFirestore();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [posting, setPosting] = useState(false);

  const postsQuery = useMemo(() => {
    if (!db) return null;
    return query(collection(db, 'posts'), orderBy('createdAt', 'desc'));
  }, [db]);

  const { data: posts, loading: postsLoading } = useCollection<ForumPost>(postsQuery);

  const handleSignIn = async () => {
    if (!auth) return;
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
    } catch (error) {
      console.error('Sign in error:', error);
    }
  };

  const handleSignOut = () => auth && signOut(auth);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !db || !title.trim() || !content.trim()) return;

    setPosting(true);
    const postData = {
      title: title.trim(),
      content: content.trim(),
      authorName: user.displayName || 'Anonymous',
      authorUid: user.uid,
      authorPhoto: user.photoURL || '',
      createdAt: serverTimestamp(),
    };

    const postsRef = collection(db, 'posts');
    
    addDoc(postsRef, postData)
      .then(() => {
        setTitle('');
        setContent('');
        setPosting(false);
      })
      .catch(async (error) => {
        const permissionError = new FirestorePermissionError({
          path: 'posts',
          operation: 'create',
          requestResourceData: postData,
        } satisfies SecurityRuleContext);
        errorEmitter.emit('permission-error', permissionError);
        setPosting(false);
      });
  };

  return (
    <div className="min-h-screen bg-muted/30">
      <nav className="bg-background border-b sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Leaf className="text-primary h-6 w-6" />
            <span className="text-xl font-bold font-headline">Grow Stories</span>
          </div>
          {user ? (
            <div className="flex items-center gap-4">
              <Avatar className="h-8 w-8">
                <AvatarImage src={user.photoURL || ''} />
                <AvatarFallback>{user.displayName?.[0]}</AvatarFallback>
              </Avatar>
              <Button variant="ghost" size="sm" onClick={handleSignOut}>
                <LogOut className="h-4 w-4 mr-2" /> Sign Out
              </Button>
            </div>
          ) : (
            <Button size="sm" onClick={handleSignIn} disabled={authLoading}>
              {authLoading ? <Loader2 className="animate-spin h-4 w-4" /> : <><LogIn className="h-4 w-4 mr-2" /> Join Community</>}
            </Button>
          )}
        </div>
      </nav>

      <main className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="mb-12">
          <h1 className="text-4xl font-bold font-headline mb-4">Community Stories</h1>
          <p className="text-muted-foreground text-lg">
            Share your plant victories, struggles, and progress with fellow green thumbs.
          </p>
        </div>

        {user ? (
          <Card className="mb-12 border-none shadow-xl rounded-3xl overflow-hidden">
            <CardHeader className="bg-primary text-primary-foreground">
              <CardTitle className="flex items-center gap-2">
                <PlusCircle className="h-5 w-5" />
                Share a new story
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <form onSubmit={handleSubmit} className="space-y-4">
                <Input 
                  placeholder="Give your story a title..." 
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="rounded-xl border-muted focus:ring-primary"
                  maxLength={100}
                />
                <Textarea 
                  placeholder="How's your plant doing? Any tips for others?" 
                  rows={4}
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  className="rounded-xl border-muted focus:ring-primary"
                  maxLength={2000}
                />
                <Button 
                  disabled={posting || !title.trim() || !content.trim()} 
                  className="w-full rounded-xl bg-primary hover:bg-primary/90"
                >
                  {posting ? <Loader2 className="animate-spin" /> : "Post Story"}
                </Button>
              </form>
            </CardContent>
          </Card>
        ) : !authLoading && (
          <div className="bg-accent/10 border-2 border-dashed border-accent/30 rounded-3xl p-12 text-center mb-12">
            <MessageSquare className="h-12 w-12 text-accent mx-auto mb-4" />
            <h3 className="text-xl font-bold mb-2">Sign in to share your journey</h3>
            <p className="text-muted-foreground mb-6">Join thousands of plant lovers exchanging tips and stories.</p>
            <Button onClick={handleSignIn} className="bg-accent text-accent-foreground hover:bg-accent/90">
              Sign in with Google
            </Button>
          </div>
        )}

        <div className="space-y-8">
          {postsLoading ? (
            <div className="flex justify-center py-20">
              <Loader2 className="h-10 w-10 animate-spin text-primary" />
            </div>
          ) : posts && posts.length > 0 ? (
            posts.map((post) => (
              <Card key={post.id} className="border-none shadow-md hover:shadow-lg transition-shadow rounded-2xl overflow-hidden bg-background">
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-10 w-10 ring-2 ring-primary/10">
                        <AvatarImage src={post.authorPhoto} />
                        <AvatarFallback>{post.authorName?.[0]}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-bold leading-none">{post.authorName}</p>
                        <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {post.createdAt ? format(post.createdAt.toDate(), 'MMM d, yyyy') : 'Just now'}
                        </p>
                      </div>
                    </div>
                  </div>
                  <CardTitle className="text-2xl font-headline text-foreground">{post.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-foreground/80 leading-relaxed whitespace-pre-wrap">
                    {post.content}
                  </p>
                </CardContent>
                <CardFooter className="bg-muted/30 py-3 px-6 flex justify-between items-center">
                  <span className="text-xs font-bold text-primary/60 uppercase tracking-wider">#CommunityStories</span>
                  <div className="flex gap-2">
                    <Button variant="ghost" size="sm" className="h-8 text-muted-foreground">Like</Button>
                    <Button variant="ghost" size="sm" className="h-8 text-muted-foreground">Reply</Button>
                  </div>
                </CardFooter>
              </Card>
            ))
          ) : (
            <div className="text-center py-20">
              <p className="text-muted-foreground">No stories yet. Be the first to share!</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

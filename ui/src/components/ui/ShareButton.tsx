import React, { useState } from 'react';
import { Share2, Twitter, Linkedin, Facebook, Link, Check, X } from 'lucide-react';

interface ShareButtonProps {
  title: string;
  url: string;
  excerpt?: string;
  className?: string;
}

const ShareButton: React.FC<ShareButtonProps> = ({ title, url, excerpt, className = '' }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const fullUrl = `${window.location.origin}${url}`;
  const shareText = excerpt ? `${title}\n\n${excerpt}` : title;

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title,
          text: excerpt,
          url: fullUrl,
        });
        setIsOpen(false);
      } catch (error) {
        console.log('Error sharing:', error);
      }
    } else {
      setIsOpen(!isOpen);
    }
  };

  const copyToClipboard = async () => {
    console.log('Copy button clicked, URL:', fullUrl); // Debug log
    try {
      // First try the modern Clipboard API
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(fullUrl);
        console.log('Clipboard API copy successful'); // Debug log
        setCopied(true);
        setTimeout(() => {
          setCopied(false);
          setIsOpen(false);
        }, 2000);
      } else {
        console.log('Using fallback copy method'); // Debug log
        // Fallback for older browsers or non-HTTPS
        const textArea = document.createElement('textarea');
        textArea.value = fullUrl;
        textArea.style.position = 'fixed';
        textArea.style.left = '-999999px';
        textArea.style.top = '-999999px';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        
        try {
          const success = document.execCommand('copy');
          console.log('Fallback copy result:', success); // Debug log
          if (success) {
            setCopied(true);
            setTimeout(() => {
              setCopied(false);
              setIsOpen(false);
            }, 2000);
          } else {
            throw new Error('execCommand copy returned false');
          }
        } catch (fallbackError) {
          console.error('Fallback copy failed:', fallbackError);
          // Show a simple alert as last resort
          alert(`Copy this link: ${fullUrl}`);
        } finally {
          document.body.removeChild(textArea);
        }
      }
    } catch (error) {
      console.error('Failed to copy:', error);
      // Try the fallback method
      try {
        const textArea = document.createElement('textarea');
        textArea.value = fullUrl;
        textArea.style.position = 'fixed';
        textArea.style.left = '-999999px';
        textArea.style.top = '-999999px';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        const success = document.execCommand('copy');
        document.body.removeChild(textArea);
        
        if (success) {
          console.log('Fallback copy successful'); // Debug log
          setCopied(true);
          setTimeout(() => {
            setCopied(false);
            setIsOpen(false);
          }, 2000);
        } else {
          throw new Error('execCommand copy returned false');
        }
      } catch (fallbackError) {
        console.error('All copy methods failed:', fallbackError);
        alert(`Copy this link: ${fullUrl}`);
      }
    }
  };

  const shareToTwitter = () => {
    const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(fullUrl)}`;
    window.open(twitterUrl, '_blank', 'width=550,height=420');
    setIsOpen(false);
  };

  const shareToLinkedIn = () => {
    const linkedinUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(fullUrl)}`;
    window.open(linkedinUrl, '_blank', 'width=550,height=420');
    setIsOpen(false);
  };

  const shareToFacebook = () => {
    const facebookUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(fullUrl)}`;
    window.open(facebookUrl, '_blank', 'width=550,height=420');
    setIsOpen(false);
  };

  return (
    <div className={`relative ${className}`}>
      <button
        onClick={handleNativeShare}
        className="flex items-center text-gray-600 hover:text-primary-600 transition-colors"
      >
        <Share2 className="h-4 w-4 mr-2" />
        Share
      </button>

      {/* Share Options Dropdown */}
      {isOpen && (
        <>
          {/* Backdrop */}
          <div 
            className="fixed inset-0 z-40" 
            onClick={() => setIsOpen(false)}
          />
          
          {/* Dropdown */}
          <div className="absolute right-0 top-full mt-2 w-64 bg-white rounded-xl shadow-2xl border border-gray-200 z-50">
            <div className="p-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-gray-900">Share this article</h3>
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              
              <div className="space-y-2">
                {/* Copy Link */}
                <button
                  onClick={copyToClipboard}
                  className={`w-full flex items-center p-3 rounded-lg transition-all duration-200 ${
                    copied 
                      ? 'bg-green-50 border border-green-200' 
                      : 'hover:bg-gray-50'
                  }`}
                >
                  {copied ? (
                    <>
                      <Check className="h-5 w-5 mr-3 text-green-600 animate-pulse" />
                      <span className="text-green-600 font-medium">Copied to clipboard!</span>
                    </>
                  ) : (
                    <>
                      <Link className="h-5 w-5 mr-3 text-gray-600" />
                      <span className="text-gray-900">Copy link</span>
                    </>
                  )}
                </button>

                {/* Twitter */}
                <button
                  onClick={shareToTwitter}
                  className="w-full flex items-center p-3 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <Twitter className="h-5 w-5 mr-3 text-sky-500" />
                  <span className="text-gray-900">Share on Twitter</span>
                </button>

                {/* LinkedIn */}
                <button
                  onClick={shareToLinkedIn}
                  className="w-full flex items-center p-3 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <Linkedin className="h-5 w-5 mr-3 text-blue-600" />
                  <span className="text-gray-900">Share on LinkedIn</span>
                </button>

                {/* Facebook */}
                <button
                  onClick={shareToFacebook}
                  className="w-full flex items-center p-3 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <Facebook className="h-5 w-5 mr-3 text-blue-600" />
                  <span className="text-gray-900">Share on Facebook</span>
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default ShareButton; 
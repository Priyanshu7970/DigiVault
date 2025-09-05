
const ShareDoc = ({ documentName, documentLink, onShare }) => {
  const [showShareOptions, setShowShareOptions] = useState(false);
  const [isCopied, setIsCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(documentLink);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
      if (onShare) onShare('link');
    } catch (err) {
      console.error('Failed to copy text:', err);
    }
  };

  const handleEmailShare = () => {
    const subject = `Sharing ${documentName} from DigiVault`;
    const body = `Hello, I'm sharing the document "${documentName}" with you. You can access it here: ${documentLink}`;
    window.open(`mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`);
    if (onShare) onShare('email');
    setShowShareOptions(false);
  };

  return (
    <div className="flex flex-col items-center p-4 border rounded-xl border-gray-300 bg-white">
      <div className="flex items-center justify-between w-full">
        <div className="flex items-center">
          <FileIcon className="text-blue-500 w-5 h-5 mr-2" />
          <span className="text-gray-800 font-medium truncate">{documentName}</span>
        </div>
        <button
          onClick={() => setShowShareOptions(!showShareOptions)}
          className="flex items-center px-3 py-1 text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors text-sm"
        >
          <ShareIcon className="w-4 h-4 mr-1" />
          Share
        </button>
      </div>

      {showShareOptions && (
        <div className="w-full mt-4 space-y-3">
          <button
            onClick={handleEmailShare}
            className="flex items-center justify-center w-full px-4 py-2 text-blue-600 bg-blue-100 rounded-lg hover:bg-blue-200 transition-colors"
          >
            <EnvelopeIcon className="w-5 h-5 mr-2" />
            Share via Email
          </button>
          
          <div className="relative flex w-full">
            <input
              type="text"
              readOnly
              value={documentLink}
              className="flex-grow p-2 border border-gray-300 rounded-l-lg bg-gray-100 text-sm focus:outline-none"
            />
            <button
              onClick={handleCopy}
              className="flex items-center p-3 text-white bg-green-600 rounded-r-lg hover:bg-green-700 transition-colors"
            >
              {isCopied ? <CheckIcon className="w-5 h-5" /> : <CopyIcon className="w-5 h-5" />}
            </button>
          </div>
          {isCopied && (
            <p className="text-green-600 text-sm mt-1">Link copied!</p>
          )}
        </div>
      )}
    </div>
  );
};
export default ShareDoc;
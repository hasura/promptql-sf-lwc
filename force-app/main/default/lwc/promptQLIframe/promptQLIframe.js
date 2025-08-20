import { LightningElement, api, track } from 'lwc';

export default class PromptQLIframe extends LightningElement {
    // Public properties
    @api url = '';
    @api title = 'PromptQL Playground';
    @api height = '600px';

    // Private tracked properties
    @track isLoading = true;
    @track hasError = false;
    @track errorMessage = '';

    // Computed properties
    get containerStyle() {
        const styles = [];
        
        return styles.join('; ');
    }

    get iframeStyle() {
        const styles = [];
        
        styles.push(`height: ${this.height}`);        
        return styles.join('; ');
    }

    connectedCallback() {
        this.validateUrl();
        if (this.autoResize) {
            this.setupResizeObserver();
        }
    }

    disconnectedCallback() {
        if (this.resizeObserver) {
            this.resizeObserver.disconnect();
        }
    }

    validateUrl() {
        if (!this.url) {
            this.hasError = true;
            this.errorMessage = 'URL is required. Please provide a valid URL.';
            this.isLoading = false;
            return false;
        }

        // Basic URL validation
        try {
            new URL(this.url);
        } catch (error) {
            this.hasError = true;
            this.errorMessage = 'Invalid URL format. Please provide a valid URL.';
            this.isLoading = false;
            return false;
        }

        return true;
    }

    handleIframeLoad() {
        this.isLoading = false;
        this.hasError = false;
        
        // Dispatch custom event for parent components
        this.dispatchEvent(new CustomEvent('iframeload', {
            detail: {
                url: this.url,
                title: this.title
            }
        }));
    }

    handleIframeError() {
        this.hasError = true;
        this.errorMessage = 'Failed to load the content. Please check the URL and try again.';
        this.isLoading = false;
        
        // Dispatch custom event for parent components
        this.dispatchEvent(new CustomEvent('iframeerror', {
            detail: {
                url: this.url,
                error: this.errorMessage
            }
        }));
    }

    handleRetry() {
        this.isLoading = true;
        this.hasError = false;
        this.errorMessage = '';
        
        // Force iframe reload
        const iframe = this.template.querySelector('.promptql-iframe');
        if (iframe) {
            iframe.src = iframe.src;
        }
    }

    // Public API methods
    @api
    refresh() {
        this.handleRetry();
    }

    @api
    updateUrl(newUrl) {
        this.url = newUrl;
        this.validateUrl();
        if (!this.hasError) {
            this.refresh();
        }
    }

    @api
    setHeight(newHeight) {
        this.height = newHeight;
    }

    @api
    setWidth(newWidth) {
        this.width = newWidth;
    }
}

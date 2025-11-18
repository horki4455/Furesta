/**
 * Component Loader
 * HTMLコンポーネントを動的に読み込むスクリプト
 */

// コンポーネントのマッピング
const components = [
    { id: 'header-component', file: 'components/header.html' },
    { id: 'hero-component', file: 'components/hero.html' },
    { id: 'about-component', file: 'components/about.html' },
    { id: 'services-component', file: 'components/services.html' },
    { id: 'company-component', file: 'components/company.html' },
    { id: 'contact-component', file: 'components/contact.html' },
    { id: 'footer-component', file: 'components/footer.html' }
];

/**
 * コンポーネントを読み込む関数
 */
async function loadComponent(componentId, componentFile) {
    try {
        const response = await fetch(componentFile);
        if (!response.ok) {
            throw new Error(`Failed to load ${componentFile}`);
        }
        const html = await response.text();
        const element = document.getElementById(componentId);
        if (element) {
            element.innerHTML = html;
        }
    } catch (error) {
        console.error(`Error loading component ${componentFile}:`, error);
    }
}

/**
 * すべてのコンポーネントを読み込む
 */
async function loadAllComponents() {
    try {
        await Promise.all(
            components.map(({ id, file }) => loadComponent(id, file))
        );
        
        // コンポーネントの読み込みが完了したら、イベントを発火
        document.dispatchEvent(new CustomEvent('componentsLoaded'));
    } catch (error) {
        console.error('Error loading components:', error);
    }
}

// DOMの読み込みが完了したらコンポーネントを読み込む
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', loadAllComponents);
} else {
    loadAllComponents();
}

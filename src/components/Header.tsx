interface HeaderProps {
    apiKey: string;
    selectedModel: string;
    onOpenApiKeyModal: () => void;
    onSelectModel: (model: string) => void;
    onLogout: () => void;
}

const AI_MODELS = [
    { id: 'gemini-2.5-flash', name: 'Gemini 2.5 Flash', description: 'Mặc định, ổn định', isDefault: true },
    { id: 'gemini-3-flash-preview', name: 'Gemini 3 Flash', description: 'Frontier-class, mạnh mẽ', isDefault: false },
    { id: 'gemini-3.1-flash-lite-preview', name: 'Gemini 3.1 Lite', description: 'Nhanh nhất, rẻ nhất', isDefault: false },
    { id: 'gemini-2.5-pro', name: 'Gemini 2.5 Pro', description: 'Deep reasoning', isDefault: false }
];

export default function Header({ apiKey, selectedModel, onOpenApiKeyModal, onSelectModel, onLogout }: HeaderProps) {
    return (
        <header className="app-header">
            <div className="header-left">
                <div className="logo">
                    <i className="fas fa-wand-magic-sparkles"></i>
                    <h1>EZ Giáo Án</h1>
                </div>
            </div>

            <div className="header-center">
                <div className="model-selector">
                    <span className="model-label"><i className="fas fa-microchip"></i> Model AI:</span>
                    <div className="model-cards">
                        {AI_MODELS.map((model) => (
                            <button
                                key={model.id}
                                className={`model-card ${selectedModel === model.id ? 'active' : ''} ${model.isDefault ? 'default' : ''}`}
                                onClick={() => onSelectModel(model.id)}
                                title={model.description}
                            >
                                <span className="model-name">{model.name}</span>
                                {model.isDefault && <span className="default-badge">Default</span>}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            <div className="header-right">
                <button className="settings-btn" onClick={onOpenApiKeyModal}>
                    <i className="fas fa-key"></i>
                    <span>Nhập API Key</span>
                    {!apiKey && <span className="api-key-warning">Lấy API key để sử dụng app</span>}
                </button>
                {apiKey && (
                    <div className="api-status connected">
                        <i className="fas fa-check-circle"></i>
                        <span>API Connected</span>
                    </div>
                )}
                <span className="version-badge">v2.0</span>
                <button className="logout-btn" onClick={onLogout} title="Đăng xuất">
                    <i className="fas fa-sign-out-alt"></i>
                    <span>Đăng xuất</span>
                </button>
            </div>
        </header>
    );
}

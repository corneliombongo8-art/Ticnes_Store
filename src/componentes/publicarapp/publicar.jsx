<<<<<<< HEAD
import Header from '../header/header';
import Footer from '../footer/footer';
import {navLinks} from "../../data/db.json";

function Publicar(){
    return (
        <section>
                      
            <Header navLinks={navLinks} />
    
            <section className="max-w-7xl mx-auto px-6 py-8">
    
                <article className="mt-25">
                    <h1>Hello, We are Ticnes AI</h1>
                    <p>Publicar App</p>
                </article>
    
=======
import { useState } from 'react';
import Header from '../header/header';
import Footer from '../footer/footer';
import { navLinks } from "../../data/db.json";
import { Link } from 'react-router-dom';

function Publicar() {
    const [precoModelo, setPrecoModelo] = useState('gratuito');
    const [precoValor, setPrecoValor] = useState('');
    const [nomeApp, setNomeApp] = useState('');
    const [categoria, setCategoria] = useState('');
    const [tamanhoMB, setTamanhoMB] = useState('');
    const [descricao, setDescricao] = useState('');
    const [urlApp, setUrlApp] = useState('');
    const [aceitouTermos, setAceitouTermos] = useState(false);
    const [iconeFile, setIconeFile] = useState(null);
    const [imagemFiles, setImagemFiles] = useState([null, null, null, null, null]);
    const [uploadProgress, setUploadProgress] = useState(0);

    const handlePublicar = (e) => {
        e.preventDefault();
        
        // Validação básica
        if (!nomeApp || !categoria || !descricao || !urlApp || !aceitouTermos) {
            alert('Por favor, preencha todos os campos obrigatórios!');
            return;
        }
        
        if (descricao.length < 100) {
            alert('A descrição deve ter no mínimo 100 caracteres!');
            return;
        }
        
        // Simulação de upload
        setUploadProgress(0);
        const interval = setInterval(() => {
            setUploadProgress(prev => {
                if (prev >= 100) {
                    clearInterval(interval);
                    return 100;
                }
                return prev + 10;
            });
        }, 100);
        
        // Sucesso após "upload"
        setTimeout(() => {
            alert('🎉 Aplicativo publicado com sucesso!\n\nSeu app está sendo revisado e logo estará disponível na Ticnes Store.');
            // Resetar formulário
            resetFormulario();
        }, 1500);
    };

    const handleIconeUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            // Validar tipo de arquivo
            if (!file.type.match('image/(png|jpeg|jpg)')) {
                alert('Por favor, selecione uma imagem PNG ou JPG!');
                return;
            }
            
            // Validar tamanho (máximo 5MB)
            if (file.size > 5 * 1024 * 1024) {
                alert('A imagem deve ter no máximo 5MB!');
                return;
            }
            
            setIconeFile(file);
            
            // Pré-visualização (simulada - em produção você usaria URL.createObjectURL)
            alert(`Ícone selecionado: ${file.name}\nTamanho: ${(file.size / 1024).toFixed(2)}KB`);
        }
    };

    const handleImagemUpload = (index, e) => {
        const file = e.target.files[0];
        if (file) {
            // Validar tipo de arquivo
            if (!file.type.match('image/(png|jpeg|jpg|gif)')) {
                alert('Por favor, selecione uma imagem PNG, JPG ou GIF!');
                return;
            }
            
            // Validar tamanho (máximo 10MB)
            if (file.size > 10 * 1024 * 1024) {
                alert('A imagem deve ter no máximo 10MB!');
                return;
            }
            
            const novasImagens = [...imagemFiles];
            novasImagens[index] = file;
            setImagemFiles(novasImagens);
            
            alert(`Imagem ${index + 1} selecionada: ${file.name}`);
        }
    };

    const resetFormulario = () => {
        setPrecoModelo('gratuito');
        setPrecoValor('');
        setNomeApp('');
        setCategoria('');
        setTamanhoMB('');
        setDescricao('');
        setUrlApp('');
        setAceitouTermos(false);
        setIconeFile(null);
        setImagemFiles([null, null, null, null, null]);
        setUploadProgress(0);
    };

    const handleSalvarRascunho = () => {
        const dados = {
            nomeApp,
            categoria,
            precoModelo,
            precoValor,
            tamanhoMB,
            descricao,
            urlApp
        };
        localStorage.setItem('appRascunho', JSON.stringify(dados));
        alert('📝 Rascunho salvo com sucesso!');
    };

    const handleCancelar = () => {
        if (window.confirm('Tem certeza que deseja cancelar? Todas as alterações serão perdidas.')) {
            resetFormulario();
        }
    };

    return (
        <section className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
                      
            <Header navLinks={navLinks} />
    
            <section className="max-w-6xl mx-auto px-4 sm:px-6 py-8 md:py-12">
                
                {/* Cabeçalho da Página */}
                <article className="mb-10 mt-12 text-center">
                    <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                        Publique seu App na <span className="text-blue-600">Ticnes Store</span>
                    </h1>
                    <p className="text-gray-600 text-lg max-w-3xl mx-auto">
                        Alcança milhares de usuários e transforma a vida das pessoas com a tua aplicação. 
                        O processo é simples, rápido e gratuito!
                    </p>
                </article>

                {/* Formulário Principal */}
                <form onSubmit={handlePublicar} className="bg-white rounded-2xl shadow-xl p-6 md:p-8 mb-10">
                    <div className="mb-8">
                        <h2 className="text-2xl font-bold text-gray-800 mb-2">Informações Básicas</h2>
                        <p className="text-gray-500">Preencha os detalhes principais do seu aplicativo</p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8">
                        {/* Coluna Esquerda */}
                        <div className="space-y-6">
                            {/* Nome do App */}
                            <div>
                                <label className="block text-gray-700 font-medium mb-2">
                                    Nome do Aplicativo *
                                </label>
                                <input
                                    type="text"
                                    value={nomeApp}
                                    onChange={(e) => setNomeApp(e.target.value)}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                                    placeholder="Ex: AI Photo Editor Pro"
                                    required
                                />
                            </div>

                            {/* Categoria */}
                            <div>
                                <label className="block text-gray-700 font-medium mb-2">
                                    Categoria *
                                </label>
                                <select 
                                    value={categoria}
                                    onChange={(e) => setCategoria(e.target.value)}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                                    required
                                >
                                    <option value="">Selecione uma categoria</option>
                                    <option value="productivity">Produtividade</option>
                                    <option value="education">Educação</option>
                                    <option value="entertainment">Entretenimento</option>
                                    <option value="health">Saúde & Fitness</option>
                                    <option value="business">Negócios</option>
                                    <option value="photo">Fotografia</option>
                                    <option value="ai">Inteligência Artificial</option>
                                </select>
                            </div>

                            {/* Preço */}
                            <div>
                                <label className="block text-gray-700 font-medium mb-2">
                                    Modelo de Preço *
                                </label>
                                <div className="flex space-x-4">
                                    <button
                                        type="button"
                                        onClick={() => setPrecoModelo('gratuito')}
                                        className={`flex-1 py-3 border rounded-lg font-medium transition ${
                                            precoModelo === 'gratuito' 
                                            ? 'border-blue-600 text-blue-600 bg-blue-50' 
                                            : 'border-gray-300 text-gray-700 hover:border-blue-600 hover:text-blue-600'
                                        }`}
                                    >
                                        Gratuito
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setPrecoModelo('pago')}
                                        className={`flex-1 py-3 border rounded-lg font-medium transition ${
                                            precoModelo === 'pago' 
                                            ? 'border-blue-600 text-blue-600 bg-blue-50' 
                                            : 'border-gray-300 text-gray-700 hover:border-blue-600 hover:text-blue-600'
                                        }`}
                                    >
                                        Pago
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setPrecoModelo('freemium')}
                                        className={`flex-1 py-3 border rounded-lg font-medium transition ${
                                            precoModelo === 'freemium' 
                                            ? 'border-blue-600 text-blue-600 bg-blue-50' 
                                            : 'border-gray-300 text-gray-700 hover:border-blue-600 hover:text-blue-600'
                                        }`}
                                    >
                                        Freemium
                                    </button>
                                </div>
                            </div>

                            {/* Valor (se pago) */}
                            <div>
                                <label className="block text-gray-700 font-medium mb-2">
                                    Preço (USD)
                                </label>
                                <div className="relative">
                                    <span className="absolute left-3 top-3 text-gray-500">$</span>
                                    <input
                                        type="number"
                                        value={precoValor}
                                        onChange={(e) => setPrecoValor(e.target.value)}
                                        step="0.99"
                                        min="0"
                                        disabled={precoModelo === 'gratuito'}
                                        className={`w-full pl-8 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition ${
                                            precoModelo === 'gratuito' 
                                            ? 'bg-gray-100 cursor-not-allowed' 
                                            : 'border-gray-300'
                                        }`}
                                        placeholder={precoModelo === 'gratuito' ? 'Apenas para apps pagos' : '0.00'}
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Coluna Direita */}
                        <div className="space-y-6">
                            {/* Ícone do App */}
                            <div>
                                <label className="block text-gray-700 font-medium mb-2">
                                    Ícone do Aplicativo *
                                </label>
                                <div className="border-2 border-dashed border-gray-300 rounded-2xl p-8 text-center hover:border-blue-400 transition cursor-pointer">
                                    <input
                                        type="file"
                                        id="iconeUpload"
                                        accept="image/png, image/jpeg, image/jpg"
                                        onChange={handleIconeUpload}
                                        className="hidden"
                                    />
                                    <label htmlFor="iconeUpload" className="cursor-pointer">
                                        <div className="mx-auto w-20 h-20 bg-blue-100 rounded-2xl flex items-center justify-center mb-4">
                                            {iconeFile ? (
                                                <span className="text-2xl">✅</span>
                                            ) : (
                                                <span className="text-3xl">📱</span>
                                            )}
                                        </div>
                                        <p className="text-gray-600 mb-2">
                                            {iconeFile ? `Ícone: ${iconeFile.name}` : 'Arraste e solte o ícone aqui'}
                                        </p>
                                        <p className="text-sm text-gray-500">PNG ou JPG • 512x512px • Máx 5MB</p>
                                        <button 
                                            type="button"
                                            className="mt-4 px-6 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition"
                                        >
                                            {iconeFile ? 'Alterar Ícone' : 'Escolher Arquivo'}
                                        </button>
                                    </label>
                                </div>
                            </div>

                            {/* Tamanho (MB) */}
                            <div>
                                <label className="block text-gray-700 font-medium mb-2">
                                    Tamanho Aproximado (MB)
                                </label>
                                <input
                                    type="number"
                                    value={tamanhoMB}
                                    onChange={(e) => setTamanhoMB(e.target.value)}
                                    min="0"
                                    step="0.1"
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                                    placeholder="Ex: 45"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Descrição */}
                    <div className="mt-8">
                        <label className="block text-gray-700 font-medium mb-2">
                            Descrição do Aplicativo * 
                            <span className="ml-2 text-sm font-normal text-gray-500">
                                ({descricao.length}/100 caracteres mínimos)
                            </span>
                        </label>
                        <textarea
                            rows="4"
                            value={descricao}
                            onChange={(e) => setDescricao(e.target.value)}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                            placeholder="Descreva as funcionalidades, benefícios e características únicas do seu app..."
                            required
                        ></textarea>
                        {descricao.length > 0 && descricao.length < 100 && (
                            <p className="text-sm text-red-500 mt-2">
                                Ainda faltam {100 - descricao.length} caracteres
                            </p>
                        )}
                    </div>

                    {/* Imagens de Demonstração */}
                    <div className="mt-8">
                        <label className="block text-gray-700 font-medium mb-4">
                            Imagens de Demonstração (até 5 imagens)
                        </label>
                        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                            {[0, 1, 2, 3, 4].map((index) => (
                                <div key={index} className="relative">
                                    <input
                                        type="file"
                                        id={`imagemUpload-${index}`}
                                        accept="image/png, image/jpeg, image/jpg, image/gif"
                                        onChange={(e) => handleImagemUpload(index, e)}
                                        className="hidden"
                                    />
                                    <label htmlFor={`imagemUpload-${index}`}>
                                        <div className="aspect-[9/16] border-2 border-dashed border-gray-300 rounded-xl flex items-center justify-center hover:border-blue-400 transition cursor-pointer">
                                            {imagemFiles[index] ? (
                                                <div className="text-center">
                                                    <div className="text-2xl mb-2">✅</div>
                                                    <p className="text-xs text-gray-500">Imagem {index + 1}</p>
                                                </div>
                                            ) : (
                                                <div className="text-center">
                                                    <div className="text-2xl mb-2">📸</div>
                                                    <p className="text-sm text-gray-500">Imagem {index + 1}</p>
                                                </div>
                                            )}
                                        </div>
                                    </label>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* URL/Referência */}
                    <div className="mt-8">
                        <label className="block text-gray-700 font-medium mb-2">
                            URL do Aplicativo *
                        </label>
                        <input
                            type="url"
                            value={urlApp}
                            onChange={(e) => setUrlApp(e.target.value)}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                            placeholder="https://play.google.com/store/apps/details?id=..."
                            required
                        />
                    </div>

                    {/* Termos e Condições */}
                    <div className="mt-8 pt-6 border-t border-gray-200">
                        <div className="flex items-start">
                            <input
                                type="checkbox"
                                id="terms"
                                checked={aceitouTermos}
                                onChange={(e) => setAceitouTermos(e.target.checked)}
                                className="mt-1 mr-3 h-5 w-5 text-blue-600 rounded cursor-pointer"
                                required
                            />
                            <label htmlFor="terms" className="text-gray-700 cursor-pointer">
                                Concordo com os <a href="#" className="text-blue-600 hover:underline">Termos de Serviço</a> e <a href="#" className="text-blue-600 hover:underline">Política de Privacidade</a> da Ticnes AI. Confirmo que sou o proprietário ou tenho os direitos necessários para publicar este aplicativo. *
                            </label>
                        </div>
                    </div>

                    {/* Progresso do Upload */}
                    {uploadProgress > 0 && uploadProgress < 100 && (
                        <div className="mt-6">
                            <div className="flex justify-between mb-1">
                                <span className="text-sm font-medium text-blue-700">Publicando...</span>
                                <span className="text-sm font-medium text-blue-700">{uploadProgress}%</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2.5">
                                <div 
                                    className="bg-blue-600 h-2.5 rounded-full transition-all duration-300" 
                                    style={{ width: `${uploadProgress}%` }}
                                ></div>
                            </div>
                        </div>
                    )}

                    {/* Botões de Ação */}
                    <div className="mt-10 flex flex-col sm:flex-row gap-4">
                        <button 
                            type="submit"
                            className="flex-1 py-4 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition transform hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed"
                            disabled={uploadProgress > 0 && uploadProgress < 100}
                        >
                            {uploadProgress > 0 && uploadProgress < 100 ? 'Publicando...' : 'Publicar Aplicativo'}
                        </button>
                        <button 
                            type="button"
                            onClick={handleSalvarRascunho}
                            className="flex-1 py-4 border border-gray-300 text-gray-700 font-medium rounded-xl hover:border-gray-400 transition"
                        >
                            Salvar como Rascunho
                        </button>
                        <button 
                            type="button"
                            onClick={handleCancelar}
                            className="flex-1 py-4 border border-red-300 text-red-600 font-medium rounded-xl hover:bg-red-50 transition"
                        >
                            Cancelar
                        </button>
                    </div>
                </form>

                {/* Seção de Dicas */}
                <div className="bg-blue-50 rounded-2xl p-6 md:p-8">
                    <h3 className="text-xl font-bold text-gray-800 mb-4">💡 Dicas para uma boa publicação</h3>
                    <div className="grid md:grid-cols-3 gap-6">
                        <div className="bg-white p-4 rounded-xl shadow-sm">
                            <h4 className="font-semibold text-gray-800 mb-2">Imagens de Qualidade</h4>
                            <p className="text-gray-600 text-sm">Use screenshots claras que mostrem as melhores funcionalidades</p>
                        </div>
                        <div className="bg-white p-4 rounded-xl shadow-sm">
                            <h4 className="font-semibold text-gray-800 mb-2">Descrição Detalhada</h4>
                            <p className="text-gray-600 text-sm">Seja específico sobre o que seu app faz e quem ele ajuda</p>
                        </div>
                        <div className="bg-white p-4 rounded-xl shadow-sm">
                            <h4 className="font-semibold text-gray-800 mb-2">Categoria Correta</h4>
                            <p className="text-gray-600 text-sm">Escolha a categoria que melhor representa seu app</p>
                        </div>
                    </div>
                </div>

>>>>>>> 7d40b2b (ultima atualização)
            </section>
    
            <Footer />
                
        </section>
    )
}

export default Publicar;
import React, { useState, useEffect } from "react";

const Colors = () => {
  const [color, setColor] = useState("#3B82F6");
  const [inputValue, setInputValue] = useState("");
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem("colorStudioFavorites");
    return saved ? JSON.parse(saved) : [];
  });
  const [colorHistory, setColorHistory] = useState(() => {
    const saved = localStorage.getItem("colorStudioHistory");
    return saved ? JSON.parse(saved) : [];
  });
  const [showColorInfo, setShowColorInfo] = useState(false);
  const [copied, setCopied] = useState(false);
  const [gradientMode, setGradientMode] = useState(false);
  const [secondColor, setSecondColor] = useState("#EC4899");

  // Save to localStorage whenever favorites or history changes
  useEffect(() => {
    localStorage.setItem("colorStudioFavorites", JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem("colorStudioHistory", JSON.stringify(colorHistory));
  }, [colorHistory]);

  // Predefined color palettes
  const colorPalettes = {
    modern: ["#3B82F6", "#EF4444", "#10B981", "#F59E0B", "#8B5CF6", "#06B6D4"],
    pastel: ["#FDE68A", "#FCA5A5", "#A7F3D0", "#BFDBFE", "#DDD6FE", "#F9A8D4"],
    dark: ["#1F2937", "#374151", "#4B5563", "#6B7280", "#9CA3AF", "#D1D5DB"],
    vibrant: ["#FF6B6B", "#4ECDC4", "#45B7D1", "#96CEB4", "#FFEAA7", "#DDA0DD"],
  };

  // Utility functions
  const hexToRgb = (hex) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result
      ? {
          r: parseInt(result[1], 16),
          g: parseInt(result[2], 16),
          b: parseInt(result[3], 16),
        }
      : null;
  };

  const rgbToHsl = (r, g, b) => {
    r /= 255;
    g /= 255;
    b /= 255;
    const max = Math.max(r, g, b),
      min = Math.min(r, g, b);
    let h,
      s,
      l = (max + min) / 2;

    if (max === min) {
      h = s = 0;
    } else {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      switch (max) {
        case r:
          h = (g - b) / d + (g < b ? 6 : 0);
          break;
        case g:
          h = (b - r) / d + 2;
          break;
        case b:
          h = (r - g) / d + 4;
          break;
        default:
          break;
      }
      h /= 6;
    }
    return {
      h: Math.round(h * 360),
      s: Math.round(s * 100),
      l: Math.round(l * 100),
    };
  };

  const generateRandomColor = () => {
    const randomColor =
      "#" +
      Math.floor(Math.random() * 16777215)
        .toString(16)
        .padStart(6, "0");
    return randomColor.toUpperCase();
  };

  const isValidColor = (color) => {
    const div = document.createElement("div");
    div.style.color = color;
    return div.style.color !== "";
  };

  const changeColor = (e) => {
    const newColor = e.target.value;
    setInputValue(newColor);

    if (isValidColor(newColor) || newColor.match(/^#[0-9A-F]{6}$/i)) {
      setColor(newColor);
      if (newColor && !colorHistory.includes(newColor)) {
        setColorHistory((prev) => [newColor, ...prev].slice(0, 10));
      }
    }
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const addToFavorites = () => {
    if (!favorites.includes(color)) {
      setFavorites([...favorites, color]);
    }
  };

  const removeFavorite = (colorToRemove) => {
    setFavorites(favorites.filter((c) => c !== colorToRemove));
  };

  const randomizeColor = () => {
    const newColor = generateRandomColor();
    setColor(newColor);
    setInputValue(newColor);
    setColorHistory((prev) => [newColor, ...prev].slice(0, 10));
  };

  const randomizeGradient = () => {
    const color1 = generateRandomColor();
    const color2 = generateRandomColor();
    setColor(color1);
    setSecondColor(color2);
    setInputValue(color1);
  };

  // Get color information
  const getColorInfo = () => {
    const rgb = hexToRgb(color);
    if (!rgb) return null;
    const hsl = rgbToHsl(rgb.r, rgb.g, rgb.b);

    return {
      hex: color,
      rgb: `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`,
      hsl: `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`,
      brightness: Math.round((rgb.r * 299 + rgb.g * 587 + rgb.b * 114) / 1000),
    };
  };

  const colorInfo = getColorInfo();
  const isLight = colorInfo && colorInfo.brightness > 128;

  const displayStyle = gradientMode
    ? {
        background: `linear-gradient(135deg, ${color} 0%, ${secondColor} 100%)`,
      }
    : { backgroundColor: color };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-2 flex items-center justify-center gap-3">
            🎨 Advanced Color Studio
          </h1>
          <p className="text-gray-300">
            Professional color picker with advanced features
          </p>
        </div>

        {/* Main Display */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 mb-6 border border-white/20">
          <div
            style={displayStyle}
            className={`w-full h-64 rounded-xl shadow-2xl flex items-center justify-center text-2xl font-bold transition-all duration-300 transform hover:scale-105 ${
              isLight ? "text-black" : "text-white"
            }`}
          >
            <div className="text-center">
              <div className="mb-2">{color || "Select a color"}</div>
              {gradientMode && (
                <div className="text-lg opacity-80">→ {secondColor}</div>
              )}
            </div>
          </div>

          {/* Controls */}
          <div className="flex flex-wrap gap-3 mt-6 justify-center">
            <button
              onClick={() => copyToClipboard(color)}
              className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
            >
              📋 {copied ? "Copied!" : "Copy"}
            </button>

            <button
              onClick={addToFavorites}
              className="bg-pink-500 hover:bg-pink-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
            >
              ❤️ Favorite
            </button>

            <button
              onClick={gradientMode ? randomizeGradient : randomizeColor}
              className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
            >
              🎲 Random
            </button>

            <button
              onClick={() => setShowColorInfo(!showColorInfo)}
              className="bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
            >
              👁️ Info
            </button>

            <button
              onClick={() => setGradientMode(!gradientMode)}
              className={`px-4 py-2 rounded-lg flex items-center gap-2 transition-colors text-white ${
                gradientMode
                  ? "bg-orange-500 hover:bg-orange-600"
                  : "bg-gray-500 hover:bg-gray-600"
              }`}
            >
              🌈 Gradient {gradientMode ? "ON" : "OFF"}
            </button>
          </div>
        </div>

        {/* Input Section */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 mb-6 border border-white/20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-white mb-2 font-semibold">
                Primary Color
              </label>
              <div className="flex gap-2">
                <input
                  onChange={changeColor}
                  value={inputValue}
                  type="text"
                  placeholder="Enter color (hex, rgb, name)"
                  className="flex-1 bg-white/20 border border-white/30 rounded-lg px-4 py-3 text-white placeholder-white/60 outline-none focus:ring-2 focus:ring-blue-500"
                />
                <input
                  type="color"
                  value={color}
                  onChange={(e) => {
                    setColor(e.target.value);
                    setInputValue(e.target.value);
                  }}
                  className="w-12 h-12 rounded-lg border-2 border-white/30 cursor-pointer"
                />
              </div>
            </div>

            {gradientMode && (
              <div>
                <label className="block text-white mb-2 font-semibold">
                  Secondary Color
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={secondColor}
                    onChange={(e) => setSecondColor(e.target.value)}
                    className="flex-1 bg-white/20 border border-white/30 rounded-lg px-4 py-3 text-white placeholder-white/60 outline-none focus:ring-2 focus:ring-purple-500"
                  />
                  <input
                    type="color"
                    value={secondColor}
                    onChange={(e) => setSecondColor(e.target.value)}
                    className="w-12 h-12 rounded-lg border-2 border-white/30 cursor-pointer"
                  />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Color Info Panel */}
        {showColorInfo && colorInfo && (
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 mb-6 border border-white/20">
            <h3 className="text-xl font-bold text-white mb-4">
              🔍 Color Information
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-white/5 rounded-lg p-3">
                <div className="text-gray-300 text-sm">HEX</div>
                <div className="text-white font-mono">{colorInfo.hex}</div>
              </div>
              <div className="bg-white/5 rounded-lg p-3">
                <div className="text-gray-300 text-sm">RGB</div>
                <div className="text-white font-mono text-sm">
                  {colorInfo.rgb}
                </div>
              </div>
              <div className="bg-white/5 rounded-lg p-3">
                <div className="text-gray-300 text-sm">HSL</div>
                <div className="text-white font-mono text-sm">
                  {colorInfo.hsl}
                </div>
              </div>
              <div className="bg-white/5 rounded-lg p-3">
                <div className="text-gray-300 text-sm">Brightness</div>
                <div className="text-white">{colorInfo.brightness}/255</div>
              </div>
            </div>
          </div>
        )}

        {/* Color Palettes */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 mb-6 border border-white/20">
          <h3 className="text-xl font-bold text-white mb-4">
            🎨 Color Palettes
          </h3>
          <div className="space-y-4">
            {Object.entries(colorPalettes).map(([name, colors]) => (
              <div key={name} className="flex items-center gap-3">
                <span className="text-white font-semibold capitalize w-20">
                  {name}:
                </span>
                <div className="flex gap-2 flex-wrap">
                  {colors.map((c, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        setColor(c);
                        setInputValue(c);
                      }}
                      style={{ backgroundColor: c }}
                      className="w-10 h-10 rounded-lg border-2 border-white/30 hover:scale-110 transition-transform cursor-pointer shadow-lg"
                      title={c}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Favorites and History */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Favorites */}
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
            <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
              ❤️ Favorites ({favorites.length})
            </h3>
            <div className="flex flex-wrap gap-2">
              {favorites.map((fav, idx) => (
                <div key={idx} className="relative group">
                  <button
                    onClick={() => {
                      setColor(fav);
                      setInputValue(fav);
                    }}
                    style={{ backgroundColor: fav }}
                    className="w-12 h-12 rounded-lg border-2 border-white/30 hover:scale-110 transition-transform cursor-pointer shadow-lg"
                    title={fav}
                  />
                  <button
                    onClick={() => removeFavorite(fav)}
                    className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full w-5 h-5 text-xs opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    ×
                  </button>
                </div>
              ))}
              {favorites.length === 0 && (
                <p className="text-gray-400 italic">
                  No favorites yet. Click the heart button to add colors!
                </p>
              )}
            </div>
          </div>

          {/* History */}
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
            <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
              📚 Recent Colors
            </h3>
            <div className="flex flex-wrap gap-2">
              {colorHistory.map((histColor, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setColor(histColor);
                    setInputValue(histColor);
                  }}
                  style={{ backgroundColor: histColor }}
                  className="w-12 h-12 rounded-lg border-2 border-white/30 hover:scale-110 transition-transform cursor-pointer shadow-lg"
                  title={histColor}
                />
              ))}
              {colorHistory.length === 0 && (
                <p className="text-gray-400 italic">
                  Your color history will appear here.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Colors;

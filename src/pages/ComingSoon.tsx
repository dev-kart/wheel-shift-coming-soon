const ComingSoon = () => {
  return (
    <div className="h-screen bg-gradient-to-br from-light-blue/20 to-background flex flex-col overflow-hidden">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-md">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-center">
            <div className="flex items-center space-x-3">
              <img
                src="/logo.png"
                alt="WheelShift Logo"
                className="w-40 h-16 object-contain"
              />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content - Centered */}
      <main className="flex-1 flex items-center justify-center px-4">
        <div className="text-center max-w-4xl">
          <h1 className="text-5xl lg:text-7xl font-bold text-navy mb-8 leading-tight font-heading">
            Something Amazing is{" "}
            <span className="text-primary">Coming Soon</span>
          </h1>

          <p className="text-2xl lg:text-3xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            We&apos;re working hard to bring you an incredible new experience.
            Stay tuned for the big reveal!
          </p>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t bg-white/80 backdrop-blur-md">
        <div className="container mx-auto px-4 py-6">
          <div className="text-center">
            <p className="text-muted-foreground text-sm">
              © 2025 WheelShift. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default ComingSoon;

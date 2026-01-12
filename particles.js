class ParticleSystem {
    constructor() {
        this.canvas = document.getElementById('particleCanvas');
        this.ctx = this.canvas.getContext('2d');
        this.particles = [];
        this.mouse = { x: null, y: null, radius: 150 };
        this.particleCount = 100;
        
        this.init();
        this.animate();
        
        window.addEventListener('resize', () => this.resize());
        window.addEventListener('mousemove', (e) => this.handleMouseMove(e));
        window.addEventListener('mouseout', () => this.handleMouseOut());
    }
    
    init() {
        this.resize();
        this.createParticles();
    }
    
    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }
    
    createParticles() {
        this.particles = [];
        for (let i = 0; i < this.particleCount; i++) {
            const size = Math.random() * 3 + 1;
            const x = Math.random() * this.canvas.width;
            const y = Math.random() * this.canvas.height;
            const speedX = (Math.random() - 0.5) * 2;
            const speedY = (Math.random() - 0.5) * 2;
            
            this.particles.push({
                x, y, size, speedX, speedY,
                baseX: x,
                baseY: y,
                density: Math.random() * 30 + 1
            });
        }
    }
    
    handleMouseMove(e) {
        this.mouse.x = e.x;
        this.mouse.y = e.y;
    }
    
    handleMouseOut() {
        this.mouse.x = null;
        this.mouse.y = null;
    }
    
    drawParticles() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        for (let i = 0; i < this.particles.length; i++) {
            const particle = this.particles[i];
            
            // 绘制粒子
            this.ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
            this.ctx.beginPath();
            this.ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
            this.ctx.closePath();
            this.ctx.fill();
            
            // 绘制连线
            for (let j = i + 1; j < this.particles.length; j++) {
                const particle2 = this.particles[j];
                const dx = particle.x - particle2.x;
                const dy = particle.y - particle2.y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < 100) {
                    this.ctx.strokeStyle = `rgba(255, 255, 255, ${0.2 * (1 - distance / 100)})`;
                    this.ctx.lineWidth = 1;
                    this.ctx.beginPath();
                    this.ctx.moveTo(particle.x, particle.y);
                    this.ctx.lineTo(particle2.x, particle2.y);
                    this.ctx.stroke();
                }
            }
        }
    }
    
    updateParticles() {
        for (let particle of this.particles) {
            // 鼠标交互 - 反重力效果
            if (this.mouse.x != null && this.mouse.y != null) {
                const dx = this.mouse.x - particle.x;
                const dy = this.mouse.y - particle.y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < this.mouse.radius) {
                    const forceDirectionX = dx / distance;
                    const forceDirectionY = dy / distance;
                    const force = (this.mouse.radius - distance) / this.mouse.radius;
                    const directionX = forceDirectionX * force * particle.density;
                    const directionY = forceDirectionY * force * particle.density;
                    
                    // 反重力效果 - 粒子被推开
                    particle.x -= directionX;
                    particle.y -= directionY;
                }
            }
            
            // 返回基础位置
            const dx = particle.baseX - particle.x;
            const dy = particle.baseY - particle.y;
            particle.x += dx * 0.05;
            particle.y += dy * 0.05;
            
            // 基础移动
            particle.baseX += particle.speedX;
            particle.baseY += particle.speedY;
            
            // 边界检测
            if (particle.baseX < 0 || particle.baseX > this.canvas.width) {
                particle.speedX *= -1;
                particle.baseX = Math.max(0, Math.min(this.canvas.width, particle.baseX));
            }
            if (particle.baseY < 0 || particle.baseY > this.canvas.height) {
                particle.speedY *= -1;
                particle.baseY = Math.max(0, Math.min(this.canvas.height, particle.baseY));
            }
        }
    }
    
    animate() {
        this.updateParticles();
        this.drawParticles();
        requestAnimationFrame(() => this.animate());
    }
}

// 初始化粒子系统
document.addEventListener('DOMContentLoaded', () => {
    new ParticleSystem();
});

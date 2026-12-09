/* weather-effects.js — canvas particles and weather-specific renderers.
 * Each renderer is retained separately because image assets, particle counts,
 * movement direction and speed differ by weather condition.
 * The shared portfolioindex_url is initialized by move-core.js before use.
 */
/*
 * WEATHER / BACKGROUND FUNCTION MAP:
 * - bubble_background1: legacy DOM/CSS floating-bubble animation.
 * - bubble_background2: canvas-based floating-circle background.
 * - weather_Clear / Fine / Wind / Rain / Snow / Clouds / Overcast / Mist / Haze:
 *   independent renderers using their matching weather image and motion settings.
 * - Each renderer owns its canvas, particle list, resize handler and animation frame.
 *
 * The renderers are intentionally not collapsed into one generic class: their original
 * movement axes, particle quantities, image assets and canvas dimensions are distinct.
 * The original source used transpiler-style class helpers; these remain valid ES6-era
 * JavaScript and are kept to avoid altering particle drawing behavior.
 */
var $ = window.$;
//=============램덤 방울 particle============
	function bubble_background1(){
		var b_canbus=document.querySelector('.main-scrollall-backb');
		//setInterval(function(){/*처음에 딜레이를 주고 싶으면 이것도 활성화*/
		for (var i=1; i<5; ++i)
		{
			(function(i){
				setTimeout(function(){
					setInterval(function(){/*기본적인 딜레이 조절.처음 부부과 같이 활성화시 처음 시간+기본딜레이 시간 후에 시작 됨.*/
						var pb=Math.floor(Math.random()*60)+15;
						var bl=Math.floor(Math.random()*92)+4;
						var bt=Math.floor(Math.random()*5)+10;
						var hbt=bt/2;
						//var btm=hbt*200;
						var bubble='<span class="bubble" id="bubble'+i+'" style="width:'+pb+'px;height:'+pb+'px;left:'+bl+'%;border:2px solid rgba(0,0,0,0.15);animation:bubble-act '+hbt+'s linear infinite;"></span>';
						var bo=$('#bubble'+i);
						b_canbus.insertAdjacentHTML('beforeend',bubble);
						if (bo)
						{
							bo.remove(b_canbus.bo);
						};
					},2600);
				},i*300);
			})(i);
		}
		//},2600);
	};
	//===es6버전 original version=====================
	// function bubble_background2(){
	// 	const b_canbus=document.querySelector('.main-scrollall-backb');
	// 	const circleArray = [];
	// 	let loopCancel;
	// 	const canvas = document.createElement('canvas');
	// 	const context = canvas.getContext('2d');
	// 	b_canbus.appendChild(canvas);

	// 	function toRadian(d) {
	// 		return d * Math.PI / 180;
	// 	}

	// 	class Circle {
	// 		constructor(info) {
	// 			this.index = info.index;
	// 			this.x = info.x;
	// 			this.y = info.y;
	// 			this.speed = info.speed;
	// 			this.radius = info.radius;
	// 			this.startAngle = info.startAngle;
	// 			this.endAngle = info.endAngle;
	// 			this.clockwise = info.clockwise;
	// 			this.draw();
	// 		}

	// 		draw() {
	// 			context.beginPath();
	// 			context.arc(this.x, this.y, this.radius, this.startAngle, this.endAngle, toRadian(360), this.clockwise);
	// 			context.fillStyle = 'rgba(255, 255, 255, 0)';
	// 			context.fill();
	// 			context.strokeStyle = 'rgba(0, 0, 0, 0.15)';
	// 			context.lineWidth = '2';
	// 			context.stroke();
	// 			context.closePath();
	// 			context.fillStyle = '#fff';
	// 			//context.font = '30px bold sans-serif';
	// 			context.textAlign = "center";
	// 			//context.fillText(this.index, this.x, this.y+10);
	// 		}
	// 	}

	// 	function setLayout() {
	// 		canvas.width = window.innerWidth;
	// 		canvas.height = window.innerHeight;
	// 	}

	// 	function init() {
	// 		setLayout();
	// 		let x;
	// 		let y;
	// 		let speed;
	// 		let circle;

	// 		for (let i = 0; i < 5; i++) {
	// 			x = (Math.random() * window.innerWidth * 0.6)+(Math.random() * window.innerWidth * 0.4);
	// 			y = Math.random() * window.innerHeight * 0.9; //높이 random생성.
	// 			//y = window.innerHeight+100; //처음부터 맨 아래에서 생성하고 싶은 경우 사용.
	// 			speed = Math.random()*3 + 2;
	// 			circle = new Circle({
	// 				index: i,
	// 				x: x,
	// 				y: y,
	// 				speed: speed,
	// 				radius : Math.floor(Math.random()*30)+10,
	// 				startAngle : 360,
	// 				endAngle : 350,
	// 				clockwise : false
	// 			});
	// 			circleArray.push(circle);
	// 		}

	// 		render();
	// 	}


	// 	function render() {
	// 		context.clearRect(0, 0, canvas.width, canvas.height);
	// 		let circle;
	// 		for (let i = 0; i < circleArray.length; i++) {
	// 			circle = circleArray[i];
	// 			circle.y -= circle.speed;
	// 			if (circle.y < -circle.radius) {
	// 				circle.y = canvas.height;
	// 				circle.x = (Math.random() * window.innerWidth * 0.6)+(Math.random() * window.innerWidth * 0.4);
	// 				circle.radius = Math.floor(Math.random()*60)+15;
	// 			}
	// 			circle.draw();
	// 		}
	// 		loopCancel=requestAnimationFrame(render);
	// 	}
	// 	init();
	// 	window.addEventListener('resize', setLayout);
	// }
	//==========================================================================

	function _instanceof(left, right) { if (right != null && typeof Symbol !== "undefined" && right[Symbol.hasInstance]) { return !!right[Symbol.hasInstance](left); } else { return left instanceof right; } }
	function _classCallCheck(instance, Constructor) { if (!_instanceof(instance, Constructor)) { throw new TypeError("Cannot call a class as a function"); } }
	function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, descriptor.key, descriptor); } }
	function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); return Constructor; }

	function bubble_background2() {
		var b_canbus = document.querySelector('.main-scrollall-backb');
		var circleArray = [];
		var loopCancel;
		var canvas = document.createElement('canvas');
		b_canbus.appendChild(canvas);
		b_canbus.querySelector('canvas').classList.add('background_bubble');
		var background_bubble = document.querySelector('.background_bubble');
		var context = background_bubble.getContext('2d');

		function toRadian(d) {
			return d * Math.PI / 180;
		}

		var Circle =
		/*#__PURE__*/
		function () {
			function Circle(info) {
			_classCallCheck(this, Circle);

			this.index = info.index;
			this.x = info.x;
			this.y = info.y;
			this.speed = info.speed;
			this.radius = info.radius;
			this.startAngle = info.startAngle;
			this.endAngle = info.endAngle;
			this.clockwise = info.clockwise;
			this.draw();
			}

			_createClass(Circle, [{
			key: "draw",
			value: function draw() {
				context.beginPath();
				context.arc(this.x, this.y, this.radius, this.startAngle, this.endAngle, toRadian(360), this.clockwise);
				context.fillStyle = 'rgba(255, 255, 255, 0)';
				context.fill();
				context.strokeStyle = 'rgba(0, 0, 0, 0.15)';
				context.lineWidth = '2';
				context.stroke();
				context.closePath();
				context.fillStyle = '#fff';
				//context.font = '30px bold sans-serif';
				context.textAlign = "center";
				//context.fillText(this.index, this.x, this.y+10);
				}
			}]);

		return Circle;
	}();

		function setLayout() {
			background_bubble.width = window.innerWidth;
			background_bubble.height = window.innerHeight*1.2;
		}

		function init() {
			setLayout();
			var x;
			var y;
			var speed;
			var circle;

			for (var i = 0; i < 5; i++) {
			x = Math.random() * window.innerWidth * 0.8 + Math.random() * window.innerWidth * 0.2;
			y = Math.random() * window.innerHeight * 0.9; //높이 random생성.
			//y = window.innerHeight+100; //처음부터 맨 아래에서 생성하고 싶은 경우 사용.

			speed = Math.random() * 3 + 2;
			circle = new Circle({
				index: i,
				x: x,
				y: y,
				speed: speed,
				radius: Math.floor(Math.random() * 30) + 20,
				startAngle: 360,
				endAngle: 350,
				clockwise: false
			});
			circleArray.push(circle);
			}

			render();
		}

		function render() {
			context.clearRect(0, 0, background_bubble.width, background_bubble.height);
			var circle;

			for (var i = 0; i < circleArray.length; i++) {
			circle = circleArray[i];
			circle.y -= circle.speed; // 움직임을 아래에서 위로 주고 싶을 때 사용.
			// circle.y += circle.speed; // 움직임을 위에서 아래로 주고 싶을 때 사용.

			// 움직임을 아래에서 위로 주고 싶을 때 사용.
			if (circle.y < -circle.radius) {
				circle.y = background_bubble.height;
				circle.x = Math.random() * window.innerWidth * 0.8 + Math.random() * window.innerWidth * 0.2;
				circle.radius = Math.floor(Math.random() * 30) + 20;
			}
			//  움직임을 위에서 아래로 주고 싶을 때 사용.
			// if (circle.y > background_bubble.height) {
			// 	circle.y = 0;
			// 	circle.x = Math.random() * window.innerWidth * 0.8 + Math.random() * window.innerWidth * 0.2;
			// 	circle.radius = Math.floor(Math.random() * 30) + 20;
			// }

			circle.draw();
			}

			loopCancel = requestAnimationFrame(render);
		}

		init();
		window.addEventListener('resize', setLayout);
	};
//==========================================================
//================particle weather==========================
function weather_Clear() {
	var b_canbus = document.querySelector('#click-all-filter-landing');
	var circleArray = [];
	var loopCancel;
	var canvas = document.createElement('canvas');	
	b_canbus.appendChild(canvas);
	b_canbus.querySelector('canvas').classList.add('weather_canvas');
	var weather_canvas = document.querySelector('.weather_canvas');
	var context = weather_canvas.getContext('2d');
	weather_canvas.style.zIndex = '-1';

	function toRadian(d) {
		return d * Math.PI / 180;
	}

	var Circle =
	/*#__PURE__*/
	function () {
		function Circle(info) {
		_classCallCheck(this, Circle);
		this.index = info.index;
		this.x = info.x;
		this.y = info.y;
		this.width = info.width;
        this.height = info.height;
		this.speed = info.speed;
		this.radius = info.radius;
		this.startAngle = info.startAngle;
		this.endAngle = info.endAngle;
		this.clockwise = info.clockwise;
		this.draw();
		}

		_createClass(Circle, [{
		key: "draw",
		value: function draw() {
			var weather_img_src = portfolioindex_url+'/images/weather/weather_Clear.png';
			var weather_img = new Image();
        	weather_img.src = weather_img_src;

			// context.beginPath();
			// context.arc(this.x, this.y, this.radius, this.startAngle, this.endAngle, toRadian(360), this.clockwise);
			// context.fillStyle = 'rgba(255, 255, 255, 0)';
			// context.fill();
			// context.strokeStyle = 'rgba(0, 0, 0, 0.08)';
			// context.lineWidth = '2';
			// context.stroke();
			// context.closePath();
			// context.fillStyle = '#fff';
			// context.font = '30px bold sans-serif';
			// context.textAlign = "center";
			// context.fillText(this.index, this.x, this.y+10);

			context.drawImage(weather_img, this.x, this.y, this.width, this.height);
			}
		}]);

	return Circle;
}();
	var boxArray = []; // Box의 인스턴스들을 넣을 배열
	var phase; // 1: 기본상태 2: 패널 등장 3: 패널 보기
	function setLayout() {
		canvas.width = window.innerWidth;
		canvas.height = window.innerHeight*1.2;
	}

	function init() {
		setLayout();
		var x;
		var y;
		var speed;
		var circle;
		var random_math;

		for (var i = 0; i < 8; i++) {
			x = Math.random() * window.innerWidth * 0.8 + Math.random() * window.innerWidth * 0.2;
			y = Math.random() * window.innerHeight * 0.9; //높이 random생성.
			//y = window.innerHeight+100; //처음부터 맨 아래에서 생성하고 싶은 경우 사용.

			random_math = Math.floor(Math.random() * 90) + 80;

			speed = Math.random() * 3 + 1;
			circle = new Circle({
				index: i,
				x: x,
				y: y,
				speed: speed,
				radius: Math.floor(Math.random() * 30) + 20,
				startAngle: 360,
				endAngle: 350,
				clockwise: false,
				width: random_math,
                height: random_math
			});
			circleArray.push(circle);
		}

		render();
	}

	function render() {
		context.clearRect(0, 0, canvas.width, canvas.height);
		var circle;

		for (var i = 0; i < circleArray.length; i++) {
			circle = circleArray[i];
			circle.y -= circle.speed; // 움직임을 아래에서 위로 주고 싶을 때 사용.
			// circle.y += circle.speed; // 움직임을 위에서 아래로 주고 싶을 때 사용.

			// 움직임을 아래에서 위로 주고 싶을 때 사용.
			if (circle.y < -circle.radius) {
				circle.y = canvas.height;
				circle.x = Math.random() * window.innerWidth * 0.8 + Math.random() * window.innerWidth * 0.2;
				circle.radius = Math.floor(Math.random() * 30) + 20;
			}
			//  움직임을 위에서 아래로 주고 싶을 때 사용.
			// if (circle.y > canvas.height) {
			// 	circle.y = 0;
			// 	circle.x = Math.random() * window.innerWidth * 0.8 + Math.random() * window.innerWidth * 0.2;
			// 	circle.radius = Math.floor(Math.random() * 30) + 20;
			// }

			circle.draw();
		}

		switch (phase) {
			case 1:
				weather_canvas.panelScale = 0.1;
				weather_canvas.selectedBox = null;

				for (let i = 0; i < boxArray.length; i++) {
					box = boxArray[i];
					// box.y = box.y - box.speed; //축약 전 모습.
					
					// box.y -= box.speed; //움직임을 아래에서 위로 주고 싶을 때 사용.
					box.y += box.speed; //움직임을 위에서 아래로 주고 싶을 때 사용.

					// origin 움직임을 아래에서 위로 주고 싶을 때 사용.
					// if (box.y < -box.height) {
					//     box.y = pan_box.height;
					// }

					// 움직임을 위에서 아래로 주고 싶을 때 사용.
					if (box.y > pan_box.height) {
						box.y = 0;
					}

				}
				
				break;
			case 2:
				panel.draw();
				// panelScale += 0.02;
				weather_canvas.panelScale = weather_canvas.panelScale + (1 - weather_canvas.panelScale)*0.05;
				weather_canvas.panelAngle = weather_canvas.panelScale * 720;

				if (weather_canvas.panelScale >= 0.999) {
					weather_canvas.panelScale = 1;
					phase = 3;
				}
				break;
			case 3:
				panel.draw();
				panel.displayContent();
				break;
		}

		loopCancel = requestAnimationFrame(render);
	}

	function boxClickHandler(e) {
		var box;
		for (var i = 0; i < circleArray.length; i++) {
			box = circleArray[i];
			if (
				e.layerX > box.x &&
				e.layerX < box.x + box.width &&
				e.layerY > box.y &&
				e.layerY < box.y + box.height
			) {
				weather_canvas.selectedBox = box;
			}
		}
	
		if (phase === 1 && weather_canvas.selectedBox) {
			phase = 2;
		} else if (phase === 3) {
			phase = 1;
		}
	};

	init();
	var contents_inside = document.getElementById('contents-button-inside');
	window.addEventListener('resize', setLayout);
	contents_inside.addEventListener('click', boxClickHandler);
};

function weather_Fine() {
	var b_canbus = document.querySelector('#click-all-filter-landing');
	var circleArray = [];
	var loopCancel;
	var canvas = document.createElement('canvas');	
	b_canbus.appendChild(canvas);
	b_canbus.querySelector('canvas').classList.add('weather_canvas');
	var weather_canvas = document.querySelector('.weather_canvas');
	var context = weather_canvas.getContext('2d');
	weather_canvas.style.zIndex = '-1';

	function toRadian(d) {
		return d * Math.PI / 180;
	}

	var Circle =
	/*#__PURE__*/
	function () {
		function Circle(info) {
			_classCallCheck(this, Circle);
			this.index = info.index;
			this.x = info.x;
			this.y = info.y;
			this.width = info.width;
			this.height = info.height;
			this.speed = info.speed;
			this.radius = info.radius;
			this.startAngle = info.startAngle;
			this.endAngle = info.endAngle;
			this.clockwise = info.clockwise;
			this.draw();
		}

		_createClass(Circle, [{
		key: "draw",
		value: function draw() {
			var weather_img_src = portfolioindex_url+'/images/weather/weather_Clear.png';
			var weather_img = new Image();
        	weather_img.src = weather_img_src;

			// context.beginPath();
			// context.arc(this.x, this.y, this.radius, this.startAngle, this.endAngle, toRadian(360), this.clockwise);
			// context.fillStyle = 'rgba(255, 255, 255, 0)';
			// context.fill();
			// context.strokeStyle = 'rgba(0, 0, 0, 0.08)';
			// context.lineWidth = '2';
			// context.stroke();
			// context.closePath();
			// context.fillStyle = '#fff';
			// context.font = '30px bold sans-serif';
			// context.textAlign = "center";
			// context.fillText(this.index, this.x, this.y+10);

			context.drawImage(weather_img, this.x, this.y, this.width, this.height);
			}
		}]);

	return Circle;
}();
	var boxArray = []; // Box의 인스턴스들을 넣을 배열
	var phase; // 1: 기본상태 2: 패널 등장 3: 패널 보기
	function setLayout() {
		canvas.width = window.innerWidth;
		canvas.height = window.innerHeight*1.2;
	}

	function init() {
		setLayout();
		var x;
		var y;
		var speed;
		var circle;
		var random_math;

		for (var i = 0; i < 8; i++) {
			x = Math.random() * window.innerWidth * 0.8 + Math.random() * window.innerWidth * 0.2;
			y = Math.random() * window.innerHeight * 0.9; //높이 random생성.
			//y = window.innerHeight+100; //처음부터 맨 아래에서 생성하고 싶은 경우 사용.

			random_math = Math.floor(Math.random() * 90) + 80;

			speed = Math.random() * 3 + 1;
			circle = new Circle({
				index: i,
				x: x,
				y: y,
				speed: speed,
				radius: Math.floor(Math.random() * 30) + 20,
				startAngle: 360,
				endAngle: 350,
				clockwise: false,
				width: random_math,
                height: random_math
			});
			circleArray.push(circle);
		}

		render();
	}

	function render() {
		context.clearRect(0, 0, canvas.width, canvas.height);
		var circle;

		for (var i = 0; i < circleArray.length; i++) {
			circle = circleArray[i];
			circle.y -= circle.speed; // 움직임을 아래에서 위로 주고 싶을 때 사용.
			// circle.y += circle.speed; // 움직임을 위에서 아래로 주고 싶을 때 사용.

			// 움직임을 아래에서 위로 주고 싶을 때 사용.
			if (circle.y < -circle.radius) {
				circle.y = canvas.height;
				circle.x = Math.random() * window.innerWidth * 0.8 + Math.random() * window.innerWidth * 0.2;
				circle.radius = Math.floor(Math.random() * 30) + 20;
			}
			//  움직임을 위에서 아래로 주고 싶을 때 사용.
			// if (circle.y > canvas.height) {
			// 	circle.y = 0;
			// 	circle.x = Math.random() * window.innerWidth * 0.8 + Math.random() * window.innerWidth * 0.2;
			// 	circle.radius = Math.floor(Math.random() * 30) + 20;
			// }

			circle.draw();
		}

		switch (phase) {
			case 1:
				weather_canvas.panelScale = 0.1;
				weather_canvas.selectedBox = null;

				for (let i = 0; i < boxArray.length; i++) {
					box = boxArray[i];
					// box.y = box.y - box.speed; //축약 전 모습.
					
					// box.y -= box.speed; //움직임을 아래에서 위로 주고 싶을 때 사용.
					box.y += box.speed; //움직임을 위에서 아래로 주고 싶을 때 사용.

					// origin 움직임을 아래에서 위로 주고 싶을 때 사용.
					// if (box.y < -box.height) {
					//     box.y = pan_box.height;
					// }

					// 움직임을 위에서 아래로 주고 싶을 때 사용.
					if (box.y > pan_box.height) {
						box.y = 0;
					}

				}
				
				break;
			case 2:
				panel.draw();
				// panelScale += 0.02;
				weather_canvas.panelScale = weather_canvas.panelScale + (1 - weather_canvas.panelScale)*0.05;
				weather_canvas.panelAngle = weather_canvas.panelScale * 720;

				if (weather_canvas.panelScale >= 0.999) {
					weather_canvas.panelScale = 1;
					phase = 3;
				}
				break;
			case 3:
				panel.draw();
				panel.displayContent();
				break;
		}

		loopCancel = requestAnimationFrame(render);
	}

	function boxClickHandler(e) {
		var box;
		for (var i = 0; i < circleArray.length; i++) {
			box = circleArray[i];
			if (
				e.layerX > box.x &&
				e.layerX < box.x + box.width &&
				e.layerY > box.y &&
				e.layerY < box.y + box.height
			) {
				weather_canvas.selectedBox = box;
			}
		}
	
		if (phase === 1 && weather_canvas.selectedBox) {
			phase = 2;
		} else if (phase === 3) {
			phase = 1;
		}
	};

	init();
	var contents_inside = document.getElementById('contents-button-inside');
	window.addEventListener('resize', setLayout);
	contents_inside.addEventListener('click', boxClickHandler);
};

function weather_Wind() {
	var b_canbus = document.querySelector('#click-all-filter-landing');
	var circleArray = [];
	var loopCancel;
	var canvas = document.createElement('canvas');
	b_canbus.appendChild(canvas);
	b_canbus.querySelector('canvas').classList.add('weather_canvas');
	var weather_canvas = document.querySelector('.weather_canvas');
	var context = weather_canvas.getContext('2d');
	weather_canvas.style.zIndex = '-1';

	function toRadian(d) {
		return d * Math.PI / 180;
	}

	var Circle =
	/*#__PURE__*/
	function () {
		function Circle(info) {
			_classCallCheck(this, Circle);
			this.index = info.index;
			this.x = info.x;
			this.y = info.y;
			this.width = info.width;
			this.height = info.height;
			this.speed = info.speed;
			this.radius = info.radius;
			this.startAngle = info.startAngle;
			this.endAngle = info.endAngle;
			this.clockwise = info.clockwise;
			this.draw();
		}

		_createClass(Circle, [{
		key: "draw",
		value: function draw() {

			var weather_img_src = portfolioindex_url+'/images/weather/weather_Clear.png';
			var weather_img = new Image();
        	weather_img.src = weather_img_src;

			// context.beginPath();
			// context.arc(this.x, this.y, this.radius, this.startAngle, this.endAngle, toRadian(360), this.clockwise);
			// context.fillStyle = 'rgba(255, 255, 255, 0)';
			// context.fill();
			// context.strokeStyle = 'rgba(0, 0, 0, 0.08)';
			// context.lineWidth = '2';
			// context.stroke();
			// context.closePath();
			// context.fillStyle = '#fff';
			// context.font = '30px bold sans-serif';
			// context.textAlign = "center";
			// context.fillText(this.index, this.x, this.y+10);

			context.drawImage(weather_img, this.x, this.y, this.width, this.height);
			}
		}]);

	return Circle;
}();
	var boxArray = []; // Box의 인스턴스들을 넣을 배열
	var phase; // 1: 기본상태 2: 패널 등장 3: 패널 보기
	function setLayout() {
		canvas.width = window.innerWidth;
		canvas.height = window.innerHeight*1.2;
	}

	function init() {
		setLayout();
		var x;
		var y;
		var speed;
		var circle;

		for (var i = 0; i < 8; i++) {
			x = Math.random() * window.innerWidth * 0.8 + Math.random() * window.innerWidth * 0.2;
			y = Math.random() * window.innerHeight * 0.9; //높이 random생성.
			//y = window.innerHeight+100; //처음부터 맨 아래에서 생성하고 싶은 경우 사용.

			random_math = Math.floor(Math.random() * 90) + 80;

			speed = Math.random() * 3 + 1;
			circle = new Circle({
				index: i,
				x: x,
				y: y,
				speed: speed,
				radius: Math.floor(Math.random() * 30) + 20,
				startAngle: 360,
				endAngle: 350,
				clockwise: false,
				width: random_math,
                height: random_math
			});
			circleArray.push(circle);
		}

		render();
	}

	function render() {
		context.clearRect(0, 0, canvas.width, canvas.height);
		var circle;

		for (var i = 0; i < circleArray.length; i++) {
			circle = circleArray[i];
			circle.x += circle.speed; // 움직임을 좌에서 우로 주고 싶을 때 사용.
			circle.y -= circle.speed; // 움직임을 아래에서 위로 주고 싶을 때 사용.
			// circle.y += circle.speed; // 움직임을 위에서 아래로 주고 싶을 때 사용.

			// 움직임을 아래에서 위로 주고 싶을 때 사용.
			if (circle.y < -circle.radius) {
				circle.y = canvas.height;
				circle.x = Math.random() * window.innerWidth * 0.8 + Math.random() * window.innerWidth * 0.2;
				circle.radius = Math.floor(Math.random() * 30) + 20;
			}
			//  움직임을 위에서 아래로 주고 싶을 때 사용.
			// if (circle.y > canvas.height) {
			// 	circle.y = 0;
			// 	circle.x = Math.random() * window.innerWidth * 0.8 + Math.random() * window.innerWidth * 0.2;
			// 	circle.radius = Math.floor(Math.random() * 30) + 20;
			// }

			// if (circle.x > circle.radius) {
			// 	circle.y = canvas.height;
			// 	circle.x = Math.random() * window.innerWidth * 0.8 + Math.random() * window.innerWidth * 0.2;
			// 	circle.radius = Math.floor(Math.random() * 30) + 20;
			// }

			circle.draw();
		}

		switch (phase) {
			case 1:
				weather_canvas.panelScale = 0.1;
				weather_canvas.selectedBox = null;

				for (let i = 0; i < boxArray.length; i++) {
					box = boxArray[i];
					// box.y = box.y - box.speed; //축약 전 모습.
					
					// box.y -= box.speed; //움직임을 아래에서 위로 주고 싶을 때 사용.
					box.y += box.speed; //움직임을 위에서 아래로 주고 싶을 때 사용.

					// origin 움직임을 아래에서 위로 주고 싶을 때 사용.
					// if (box.y < -box.height) {
					//     box.y = pan_box.height;
					// }

					// 움직임을 위에서 아래로 주고 싶을 때 사용.
					if (box.y > pan_box.height) {
						box.y = 0;
					}

				}
				
				break;
			case 2:
				panel.draw();
				// panelScale += 0.02;
				weather_canvas.panelScale = weather_canvas.panelScale + (1 - weather_canvas.panelScale)*0.05;
				weather_canvas.panelAngle = weather_canvas.panelScale * 720;

				if (weather_canvas.panelScale >= 0.999) {
					weather_canvas.panelScale = 1;
					phase = 3;
				}
				break;
			case 3:
				panel.draw();
				panel.displayContent();
				break;
		}

		loopCancel = requestAnimationFrame(render);
	}

	function boxClickHandler(e) {
		var box;
		for (var i = 0; i < circleArray.length; i++) {
			box = circleArray[i];
			if (
				e.layerX > box.x &&
				e.layerX < box.x + box.width &&
				e.layerY > box.y &&
				e.layerY < box.y + box.height
			) {
				weather_canvas.selectedBox = box;
			}
		}
	
		if (phase === 1 && weather_canvas.selectedBox) {
			phase = 2;
		} else if (phase === 3) {
			phase = 1;
		}
	};

	init();
	var contents_inside = document.getElementById('contents-button-inside');
	window.addEventListener('resize', setLayout);
	contents_inside.addEventListener('click', boxClickHandler);
};

function weather_Rain() {
	var b_canbus = document.querySelector('#click-all-filter-landing');
	var circleArray = [];
	var loopCancel;
	var canvas = document.createElement('canvas');	
	b_canbus.appendChild(canvas);
	b_canbus.querySelector('canvas').classList.add('weather_canvas');
	var weather_canvas = document.querySelector('.weather_canvas');
	var context = weather_canvas.getContext('2d');
	weather_canvas.style.zIndex = '-1';

	function toRadian(d) {
		return d * Math.PI / 180;
	}

	var Circle =
	/*#__PURE__*/
	function () {
		function Circle(info) {
			_classCallCheck(this, Circle);
			this.index = info.index;
			this.x = info.x;
			this.y = info.y;
			this.width = info.width;
			this.height = info.height;
			this.speed = info.speed;
			this.radius = info.radius;
			this.startAngle = info.startAngle;
			this.endAngle = info.endAngle;
			this.clockwise = info.clockwise;
			this.draw();
		}

		_createClass(Circle, [{
		key: "draw",
		value: function draw() {
			var weather_img_src = portfolioindex_url+'/images/weather/weather_Rain.png';
			var weather_img = new Image();
        	weather_img.src = weather_img_src;

			// context.beginPath();
			// context.arc(this.x, this.y, this.radius, this.startAngle, this.endAngle, toRadian(360), this.clockwise);
			// context.fillStyle = 'rgba(255, 255, 255, 0)';
			// context.fill();
			// context.strokeStyle = 'rgba(0, 0, 0, 0.08)';
			// context.lineWidth = '2';
			// context.stroke();
			// context.closePath();
			// context.fillStyle = '#fff';
			// context.font = '30px bold sans-serif';
			// context.textAlign = "center";
			// context.fillText(this.index, this.x, this.y+10);

			context.drawImage(weather_img, this.x, this.y, this.width, this.height);
			}
		}]);

	return Circle;
}();

	function setLayout() {
		canvas.width = window.innerWidth;
		canvas.height = window.innerHeight*1.2;
	}

	function init() {
		setLayout();
		var x;
		var y;
		var speed;
		var circle;
		var random_math;

		for (var i = 0; i < 56; i++) {
		x = Math.random() * window.innerWidth * 0.8 + Math.random() * window.innerWidth * 0.2;
		y = Math.random() * window.innerHeight * 0.9; //높이 random생성.
		//y = window.innerHeight+100; //처음부터 맨 아래에서 생성하고 싶은 경우 사용.

		speed = Math.random() * 3 + 40;
		random_math = Math.floor(Math.random() * 20) + 40;

		circle = new Circle({
			index: i,
			x: x,
			y: y,
			speed: speed,
			radius: Math.floor(Math.random() * 30) + 20,
			startAngle: 360,
			endAngle: 350,
			clockwise: false,
			width: random_math,
            height: random_math
		});
		circleArray.push(circle);
		}

		render();
	}

	function render() {
		context.clearRect(0, 0, canvas.width, canvas.height);
		var circle;

		for (var i = 0; i < circleArray.length; i++) {
		circle = circleArray[i];
		// circle.y -= circle.speed; // 움직임을 아래에서 위로 주고 싶을 때 사용.
		circle.y += circle.speed; // 움직임을 위에서 아래로 주고 싶을 때 사용.

		// 움직임을 아래에서 위로 주고 싶을 때 사용.
		// if (circle.y < -circle.radius) {
		// 	circle.y = canvas.height;
		// 	circle.x = Math.random() * window.innerWidth * 0.8 + Math.random() * window.innerWidth * 0.2;
		// 	circle.radius = Math.floor(Math.random() * 30) + 20;
		// }
		//  움직임을 위에서 아래로 주고 싶을 때 사용.
		if (circle.y > canvas.height) {
			circle.y = 0;
			circle.x = Math.random() * window.innerWidth * 0.8 + Math.random() * window.innerWidth * 0.2;
			circle.radius = Math.floor(Math.random() * 30) + 20;
		}

		circle.draw();
		}

		loopCancel = requestAnimationFrame(render);
	}

	init();
	window.addEventListener('resize', setLayout);
};

function weather_Snow() {
	var b_canbus = document.querySelector('#click-all-filter-landing');
	var circleArray = [];
	var loopCancel;
	var canvas = document.createElement('canvas');	
	b_canbus.appendChild(canvas);
	b_canbus.querySelector('canvas').classList.add('weather_canvas');
	var weather_canvas = document.querySelector('.weather_canvas');
	var context = weather_canvas.getContext('2d');
	weather_canvas.style.zIndex = '-1';

	function toRadian(d) {
		return d * Math.PI / 180;
	}

	var Circle =
	/*#__PURE__*/
	function () {
		function Circle(info) {
			_classCallCheck(this, Circle);
			this.index = info.index;
			this.x = info.x;
			this.y = info.y;
			this.width = info.width;
			this.height = info.height;
			this.speed = info.speed;
			this.radius = info.radius;
			this.startAngle = info.startAngle;
			this.endAngle = info.endAngle;
			this.clockwise = info.clockwise;
			this.draw();
		}

		_createClass(Circle, [{
		key: "draw",
		value: function draw() {
			var weather_img_src = portfolioindex_url+'/images/weather/weather_Snow.png';
			var weather_img = new Image();
        	weather_img.src = weather_img_src;

			// context.beginPath();
			// context.arc(this.x, this.y, this.radius, this.startAngle, this.endAngle, toRadian(360), this.clockwise);
			// context.fillStyle = 'rgba(255, 255, 255, 0)';
			// context.fill();
			// context.strokeStyle = 'rgba(0, 0, 0, 0.08)';
			// context.lineWidth = '2';
			// context.stroke();
			// context.closePath();
			// context.fillStyle = '#fff';
			// context.font = '30px bold sans-serif';
			// context.textAlign = "center";
			// context.fillText(this.index, this.x, this.y+10);

			context.drawImage(weather_img, this.x, this.y, this.width, this.height);
			}
		}]);

	return Circle;
}();

	function setLayout() {
		canvas.width = window.innerWidth;
		canvas.height = window.innerHeight*1.2;
	}

	function init() {
		setLayout();
		var x;
		var y;
		var speed;
		var circle;
		var random_math;

		for (var i = 0; i < 56; i++) {
		x = Math.random() * window.innerWidth * 0.8 + Math.random() * window.innerWidth * 0.2;
		y = Math.random() * window.innerHeight * 0.9; //높이 random생성.
		//y = window.innerHeight+100; //처음부터 맨 아래에서 생성하고 싶은 경우 사용.

		speed = Math.random() * 3 + 7;
		random_math = Math.floor(Math.random() * 10) + 10;

		circle = new Circle({
			index: i,
			x: x,
			y: y,
			speed: speed,
			radius: Math.floor(Math.random() * 30) + 20,
			startAngle: 360,
			endAngle: 350,
			clockwise: false,
			width: random_math,
            height: random_math
		});
		circleArray.push(circle);
		}

		render();
	}

	function render() {
		context.clearRect(0, 0, canvas.width, canvas.height);
		var circle;

		for (var i = 0; i < circleArray.length; i++) {
		circle = circleArray[i];
		// circle.y -= circle.speed; // 움직임을 아래에서 위로 주고 싶을 때 사용.
		circle.y += circle.speed; // 움직임을 위에서 아래로 주고 싶을 때 사용.

		// 움직임을 아래에서 위로 주고 싶을 때 사용.
		// if (circle.y < -circle.radius) {
		// 	circle.y = canvas.height;
		// 	circle.x = Math.random() * window.innerWidth * 0.8 + Math.random() * window.innerWidth * 0.2;
		// 	circle.radius = Math.floor(Math.random() * 30) + 20;
		// }
		//  움직임을 위에서 아래로 주고 싶을 때 사용.
		if (circle.y > canvas.height) {
			circle.y = 0;
			circle.x = Math.random() * window.innerWidth * 0.8 + Math.random() * window.innerWidth * 0.2;
			circle.radius = Math.floor(Math.random() * 30) + 20;
		}

		circle.draw();
		}

		loopCancel = requestAnimationFrame(render);
	}

	init();
	window.addEventListener('resize', setLayout);
};

function weather_Clouds() {
	var b_canbus = document.querySelector('#click-all-filter-landing');
	var circleArray = [];
	var loopCancel;
	var canvas = document.createElement('canvas');	
	b_canbus.appendChild(canvas);
	b_canbus.querySelector('canvas').classList.add('weather_canvas');
	var weather_canvas = document.querySelector('.weather_canvas');
	var context = weather_canvas.getContext('2d');
	weather_canvas.style.zIndex = '-1';

	function toRadian(d) {
		return d * Math.PI / 180;
	}

	var Circle =
	/*#__PURE__*/
	function () {
		function Circle(info) {
			_classCallCheck(this, Circle);
			this.index = info.index;
			this.x = info.x;
			this.y = info.y;
			this.width = info.width;
			this.height = info.height;
			this.speed = info.speed;
			this.radius = info.radius;
			this.startAngle = info.startAngle;
			this.endAngle = info.endAngle;
			this.clockwise = info.clockwise;
			this.draw();
		}

		_createClass(Circle, [{
		key: "draw",
		value: function draw() {
			var weather_img_src = portfolioindex_url+'/images/weather/weather_Clouds.png';
			var weather_img = new Image();
        	weather_img.src = weather_img_src;

			// context.beginPath();
			// context.arc(this.x, this.y, this.radius, this.startAngle, this.endAngle, toRadian(360), this.clockwise);
			// context.fillStyle = 'rgba(255, 255, 255, 0)';
			// context.fill();
			// context.strokeStyle = 'rgba(0, 0, 0, 0.08)';
			// context.lineWidth = '2';
			// context.stroke();
			// context.closePath();
			// context.fillStyle = '#fff';
			// context.font = '30px bold sans-serif';
			// context.textAlign = "center";
			// context.fillText(this.index, this.x, this.y+10);

			context.drawImage(weather_img, this.x, this.y*0.5, this.width, this.height);
			}
		}]);

	return Circle;
}();

	function setLayout() {
		canvas.width = window.innerWidth*1.2;
		canvas.height = window.innerHeight*1.2;
	}

	function init() {
		setLayout();
		var x;
		var y;
		var speed;
		var circle;
		var random_math;

		for (var i = 0; i < 16; i++) {
		x = Math.random() * window.innerWidth * 1.2;
		y = Math.random() * window.innerHeight * 0.9; //높이 random생성.
		//y = window.innerHeight+100; //처음부터 맨 아래에서 생성하고 싶은 경우 사용.

		speed = Math.random() * 0.8 + 1;
		random_math = Math.floor(Math.random() * 400) + 300;

		circle = new Circle({
			index: i,
			x: x,
			y: y,
			speed: speed,
			radius: Math.floor(Math.random() * 30) + 20,
			startAngle: 360,
			endAngle: 350,
			clockwise: false,
			width: random_math,
            height: random_math
		});
		circleArray.push(circle);
		}

		render();
	}

	function render() {
		context.clearRect(0, 0, canvas.width, canvas.height);
		var circle;

		for (var i = 0; i < circleArray.length; i++) {
		circle = circleArray[i];
		circle.x += circle.speed; // 움직임을 좌에서 우로 주고 싶을 때 사용.
		// circle.y -= circle.speed; // 움직임을 아래에서 위로 주고 싶을 때 사용.
		// circle.y += circle.speed; // 움직임을 위에서 아래로 주고 싶을 때 사용.

		// 움직임을 아래에서 위로 주고 싶을 때 사용.
		// if (circle.y < -circle.radius) {
		// 	circle.y = canvas.height;
		// 	circle.x = Math.random() * window.innerWidth * 0.8 + Math.random() * window.innerWidth * 0.2;
		// 	circle.radius = Math.floor(Math.random() * 30) + 20;
		// }
		//  움직임을 위에서 아래로 주고 싶을 때 사용.
		if (circle.x > canvas.width) {
			circle.y = Math.random() * window.innerWidth * 0.3 + Math.random() * window.innerWidth * 0.2;
			circle.x = 0;
			circle.radius = Math.floor(Math.random() * 30) + 20;
		}

		circle.draw();
		}

		loopCancel = requestAnimationFrame(render);
	}

	init();
	window.addEventListener('resize', setLayout);
};

function weather_Overcast() {
	var b_canbus = document.querySelector('#click-all-filter-landing');
	var circleArray = [];
	var loopCancel;
	var canvas = document.createElement('canvas');	
	b_canbus.appendChild(canvas);
	b_canbus.querySelector('canvas').classList.add('weather_canvas');
	var weather_canvas = document.querySelector('.weather_canvas');
	var context = weather_canvas.getContext('2d');
	weather_canvas.style.zIndex = '-1';

	function toRadian(d) {
		return d * Math.PI / 180;
	}

	var Circle =
	/*#__PURE__*/
	function () {
		function Circle(info) {
			_classCallCheck(this, Circle);
			this.index = info.index;
			this.x = info.x;
			this.y = info.y;
			this.width = info.width;
			this.height = info.height;
			this.speed = info.speed;
			this.radius = info.radius;
			this.startAngle = info.startAngle;
			this.endAngle = info.endAngle;
			this.clockwise = info.clockwise;
			this.draw();
		}

		_createClass(Circle, [{
		key: "draw",
		value: function draw() {
			var weather_img_src = portfolioindex_url+'/images/weather/weather_Clouds.png';
			var weather_img = new Image();
        	weather_img.src = weather_img_src;

			// context.beginPath();
			// context.arc(this.x, this.y, this.radius, this.startAngle, this.endAngle, toRadian(360), this.clockwise);
			// context.fillStyle = 'rgba(255, 255, 255, 0)';
			// context.fill();
			// context.strokeStyle = 'rgba(0, 0, 0, 0.08)';
			// context.lineWidth = '2';
			// context.stroke();
			// context.closePath();
			// context.fillStyle = '#fff';
			// context.font = '30px bold sans-serif';
			// context.textAlign = "center";
			// context.fillText(this.index, this.x, this.y+10);

			context.drawImage(weather_img, this.x, this.y, this.width, this.height);
			}
		}]);

	return Circle;
}();

	function setLayout() {
		canvas.width = window.innerWidth*1.2;
		canvas.height = window.innerHeight*1.2;
	}

	function init() {
		setLayout();
		var x;
		var y;
		var speed;
		var circle;
		var random_math;

		for (var i = 0; i < 32; i++) {
		x = Math.random() * window.innerWidth * 1.2;
		y = Math.random() * window.innerHeight * 0.9; //높이 random생성.
		//y = window.innerHeight+100; //처음부터 맨 아래에서 생성하고 싶은 경우 사용.

		speed = Math.random() * 0.8 + 1;
		random_math = Math.floor(Math.random() * 500) + 400;

		circle = new Circle({
			index: i,
			x: x,
			y: y,
			speed: speed,
			radius: Math.floor(Math.random() * 30) + 20,
			startAngle: 360,
			endAngle: 350,
			clockwise: false,
			width: random_math,
            height: random_math
		});
		circleArray.push(circle);
		}

		render();
	}

	function render() {
		context.clearRect(0, 0, canvas.width, canvas.height);
		var circle;

		for (var i = 0; i < circleArray.length; i++) {
		circle = circleArray[i];
		circle.x += circle.speed; // 움직임을 좌에서 우로 주고 싶을 때 사용.
		// circle.y -= circle.speed; // 움직임을 아래에서 위로 주고 싶을 때 사용.
		// circle.y += circle.speed; // 움직임을 위에서 아래로 주고 싶을 때 사용.

		// 움직임을 아래에서 위로 주고 싶을 때 사용.
		// if (circle.y < -circle.radius) {
		// 	circle.y = canvas.height;
		// 	circle.x = Math.random() * window.innerWidth * 0.8 + Math.random() * window.innerWidth * 0.2;
		// 	circle.radius = Math.floor(Math.random() * 30) + 20;
		// }
		//  움직임을 위에서 아래로 주고 싶을 때 사용.
		if (circle.x > canvas.width) {
			circle.y = Math.random() * window.innerWidth;
			circle.x = 0;
			circle.radius = Math.floor(Math.random() * 30) + 20;
		}

		circle.draw();
		}

		loopCancel = requestAnimationFrame(render);
	}

	init();
	window.addEventListener('resize', setLayout);
};

function weather_Mist() {
	var b_canbus = document.querySelector('#click-all-filter-landing');
	var circleArray = [];
	var loopCancel;
	var canvas = document.createElement('canvas');	
	b_canbus.appendChild(canvas);
	b_canbus.querySelector('canvas').classList.add('weather_canvas');
	var weather_canvas = document.querySelector('.weather_canvas');
	var context = weather_canvas.getContext('2d');
	weather_canvas.style.zIndex = '-1';

	function toRadian(d) {
		return d * Math.PI / 180;
	}

	var Circle =
	/*#__PURE__*/
	function () {
		function Circle(info) {
			_classCallCheck(this, Circle);
			this.index = info.index;
			this.x = info.x;
			this.y = info.y;
			this.width = info.width;
			this.height = info.height;
			this.speed = info.speed;
			this.radius = info.radius;
			this.startAngle = info.startAngle;
			this.endAngle = info.endAngle;
			this.clockwise = info.clockwise;
			this.draw();
		}

		_createClass(Circle, [{
		key: "draw",
		value: function draw() {
			var weather_img_src = portfolioindex_url+'/images/weather/weather_Mist.png';
			var weather_img = new Image();
        	weather_img.src = weather_img_src;

			// context.beginPath();
			// context.arc(this.x, this.y, this.radius, this.startAngle, this.endAngle, toRadian(360), this.clockwise);
			// context.fillStyle = 'rgba(255, 255, 255, 0)';
			// context.fill();
			// context.strokeStyle = 'rgba(0, 0, 0, 0.08)';
			// context.lineWidth = '2';
			// context.stroke();
			// context.closePath();
			// context.fillStyle = '#fff';
			// context.font = '30px bold sans-serif';
			// context.textAlign = "center";
			// context.fillText(this.index, this.x, this.y+10);

			context.drawImage(weather_img, this.x, this.y, this.width, this.height);
			}
		}]);

	return Circle;
}();

	function setLayout() {
		canvas.width = window.innerWidth*1.2;
		canvas.height = window.innerHeight*1.2;
	}

	function init() {
		setLayout();
		var x;
		var y;
		var speed;
		var circle;
		var random_math;

		for (var i = 0; i < 2; i++) {
		x = 0;
		y = Math.random() * window.innerHeight * 0.9; //높이 random생성.
		//y = window.innerHeight+100; //처음부터 맨 아래에서 생성하고 싶은 경우 사용.

		speed = Math.random() * 0.7 + 0.7;
		random_math = Math.floor(Math.random() * 1920) + 1920;

		circle = new Circle({
			index: i,
			x: x,
			y: y,
			speed: speed,
			radius: Math.floor(Math.random() * 30) + 20,
			startAngle: 360,
			endAngle: 350,
			clockwise: false,
			width: window.innerWidth*1.2,
            height: window.innerHeight*1.2
		});
		circleArray.push(circle);
		}

		render();
	}

	function render() {
		context.clearRect(0, 0, canvas.width, canvas.height);
		var circle;

		for (var i = 0; i < circleArray.length; i++) {
		circle = circleArray[i];
		// circle.x += circle.speed; // 움직임을 좌에서 우로 주고 싶을 때 사용.
		circle.y -= circle.speed; // 움직임을 아래에서 위로 주고 싶을 때 사용.
		// circle.y += circle.speed; // 움직임을 위에서 아래로 주고 싶을 때 사용.

		// 움직임을 아래에서 위로 주고 싶을 때 사용.
		// if (circle.y < -circle.radius) {
		// 	circle.y = canvas.height;
		// 	circle.x = Math.random() * window.innerWidth * 0.8 + Math.random() * window.innerWidth * 0.2;
		// 	circle.radius = Math.floor(Math.random() * 30) + 20;
		// }
		//  움직임을 위에서 아래로 주고 싶을 때 사용.
		if (circle.y < -circle.radius) {
			circle.y = canvas.height*0.6;
			circle.x = 0;
			circle.radius = Math.floor(Math.random() * 30) + 20;
		}

		circle.draw();
		}

		loopCancel = requestAnimationFrame(render);
	}

	init();
	window.addEventListener('resize', setLayout);
};

function weather_Haze() {
	var b_canbus = document.querySelector('#click-all-filter-landing');
	var circleArray = [];
	var loopCancel;
	var canvas = document.createElement('canvas');	
	b_canbus.appendChild(canvas);
	b_canbus.querySelector('canvas').classList.add('weather_canvas');
	var weather_canvas = document.querySelector('.weather_canvas');
	var context = weather_canvas.getContext('2d');
	weather_canvas.style.zIndex = '-1';

	function toRadian(d) {
		return d * Math.PI / 180;
	}

	var Circle =
	/*#__PURE__*/
	function () {
		function Circle(info) {
			_classCallCheck(this, Circle);
			this.index = info.index;
			this.x = info.x;
			this.y = info.y;
			this.width = info.width;
			this.height = info.height;
			this.speed = info.speed;
			this.radius = info.radius;
			this.startAngle = info.startAngle;
			this.endAngle = info.endAngle;
			this.clockwise = info.clockwise;
			this.draw();
		}

		_createClass(Circle, [{
		key: "draw",
		value: function draw() {
			var weather_img_src = portfolioindex_url+'/images/weather/weather_Hazy.png';
			var weather_img = new Image();
        	weather_img.src = weather_img_src;

			// context.beginPath();
			// context.arc(this.x, this.y, this.radius, this.startAngle, this.endAngle, toRadian(360), this.clockwise);
			// context.fillStyle = 'rgba(255, 255, 255, 0)';
			// context.fill();
			// context.strokeStyle = 'rgba(0, 0, 0, 0.08)';
			// context.lineWidth = '2';
			// context.stroke();
			// context.closePath();
			// context.fillStyle = '#fff';
			// context.font = '30px bold sans-serif';
			// context.textAlign = "center";
			// context.fillText(this.index, this.x, this.y+10);

			context.drawImage(weather_img, this.x, this.y, this.width, this.height);
			}
		}]);

	return Circle;
}();

	function setLayout() {
		canvas.width = window.innerWidth;
		canvas.height = window.innerHeight*1.2;
	}

	function init() {
		setLayout();
		var x;
		var y;
		var speed;
		var circle;
		var random_math;

		for (var i = 0; i < 16; i++) {
		x = Math.random() * window.innerWidth * 1.2; //넓이 random생성.
		y = Math.random() * window.innerHeight * 0.9; //높이 random생성.
		//y = window.innerHeight+100; //처음부터 맨 아래에서 생성하고 싶은 경우 사용.

		speed = Math.random() * 0.8 + 1;
		random_math = Math.floor(Math.random() * 800) + 700;

		circle = new Circle({
			index: i,
			x: x,
			y: y,
			speed: speed,
			radius: Math.floor(Math.random() * 30) + 20,
			startAngle: 360,
			endAngle: 350,
			clockwise: false,
			width: random_math,
            height: random_math
		});
		circleArray.push(circle);
		}

		render();
	}

	function render() {
		context.clearRect(0, 0, canvas.width, canvas.height);
		var circle;

		for (var i = 0; i < circleArray.length; i++) {
		circle = circleArray[i];
		// circle.x += circle.speed; // 움직임을 좌에서 우로 주고 싶을 때 사용.
		circle.y -= circle.speed; // 움직임을 아래에서 위로 주고 싶을 때 사용.
		// circle.y += circle.speed; // 움직임을 위에서 아래로 주고 싶을 때 사용.

		// 움직임을 아래에서 위로 주고 싶을 때 사용.
		// if (circle.y < -circle.radius) {
		// 	circle.y = canvas.height;
		// 	circle.x = Math.random() * window.innerWidth * 0.8 + Math.random() * window.innerWidth * 0.2;
		// 	circle.radius = Math.floor(Math.random() * 30) + 20;
		// }
		//  움직임을 위에서 아래로 주고 싶을 때 사용.
		if (circle.y < -circle.radius) {
			circle.y = canvas.height;
			circle.x = Math.random() * window.innerWidth*1.2;
			circle.radius = Math.floor(Math.random() * 30) + 20;
		}

		circle.draw();
		}

		loopCancel = requestAnimationFrame(render);
	}

	init();
	window.addEventListener('resize', setLayout);
};

//==========================================================

	/*------------------------formmail-----------------------------*/


	/*-------------------------------------------------------------*/
	// return false;

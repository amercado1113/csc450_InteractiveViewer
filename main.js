// === BASIC WEBGL SETUP ===
const canvas = document.getElementById("glcanvas");
const gl = canvas.getContext("webgl");

if (!gl) {
    alert("WebGL not supported");
}

// Clear the canvas
gl.clearColor(0.2, 0.2, 0.2, 1.0);
gl.clear(gl.COLOR_BUFFER_BIT);


// === VERTEX SHADER SOURCE ===
const vertexShaderSource = `
attribute vec3 aPosition;

void main(void) {
    gl_Position = vec4(aPosition, 1.0);
}
`;

// === FRAGMENT SHADER SOURCE ===
const fragmentShaderSource = `
precision mediump float;

void main(void) {
    gl_FragColor = vec4(1.0, 0.6, 0.2, 1.0); // orange
}
`;


// === SHADER COMPILATION FUNCTION ===
function loadShader(type, source) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);

    if (!gl.getShaderParameter(shader, gl.  COMPILE_STATUS)) {
        console.error("Shader compile error:", gl.getShaderInfoLog(shader));
        gl.deleteShader(shader);
        return null;
    }
    return shader;
}


// === CREATE SHADER PROGRAM ===
const vertexShader = loadShader(gl.VERTEX_SHADER, vertexShaderSource);
const fragmentShader = loadShader(gl.FRAGMENT_SHADER, fragmentShaderSource);

const shaderProgram = gl.createProgram();
gl.attachShader(shaderProgram, vertexShader);
gl.attachShader(shaderProgram, fragmentShader);
gl.linkProgram(shaderProgram);

// Check program linking
if (!gl.getProgramParameter(shaderProgram, gl.LINK_STATUS)) {
    console.error("Program link error:", gl.getProgramInfoLog(shaderProgram));
}

gl.useProgram(shaderProgram);


// === TRIANGLE GEOMETRY (positions only) ===
const vertices = new Float32Array([
    0.0,  0.5, 0.0,   // top
   -0.5, -0.5, 0.0,   // bottom left
    0.5, -0.5, 0.0    // bottom right
]);

// Create buffer
const vertexBuffer = gl.createBuffer();
gl.bindBuffer(gl.ARRAY_BUFFER, vertexBuffer);
gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW);

// Link vertex data to shader attribute
const aPosition = gl.getAttribLocation(shaderProgram, "aPosition");
gl.vertexAttribPointer(
    aPosition,
    3,           // 3 floats per vertex (x,y,z)
    gl.FLOAT,
    false,
    0,
    0
);
gl.enableVertexAttribArray(aPosition);


// === DRAW ===
gl.clear(gl.COLOR_BUFFER_BIT);
gl.drawArrays(gl.TRIANGLES, 0, 3);



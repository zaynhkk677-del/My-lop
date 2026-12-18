return (
    &lt;div dir="rtl" style={{ width: '100vw', height: '100vh', position: 'relative', background: '#0f172a', fontFamily: 'Tajawal, sans-serif' }}&gt;
      &lt;Canvas shadows camera={{ position: [0, 5, 8], fov: 50 }}&gt;
        &lt;ambientLight intensity={0.6} /&gt;
        &lt;directionalLight position={[5, 10, 5]} intensity={1.2} castShadow /&gt;
        &lt;Environment preset="city" /&gt;

        {/* أرضية المختبر */}
        &lt;mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]} receiveShadow&gt;
          &lt;planeGeometry args={[16, 16]} /&gt;
          &lt;meshStandardMaterial color="#1e293b" /&gt;
        &lt;/mesh&gt;
        &lt;ContactShadows position={[0, 0, 0]} opacity={0.4} scale={16} blur={2} /&gt;

        {/* العقد التعليمية للفصل الأول */}
        {CHAPTER_ONE_NODES.map((node) =&gt; (
          &lt;NetworkNodeMesh
            key={node.id}
            node={node}
            selected={selectedNode.id === node.id}
            onSelect={setSelectedNode}
          /&gt;
        ))}

        {/* القابلوات الرابطة بين الخادم ومحطة العمل */}
        &lt;Line points={[[-3, 0.5, -2], [0, 0.3, 0], [2.5, 0.5, 1.5]]} color={cableColor} lineWidth={4} /&gt;
        &lt;Line points={[[-3, 0.5, -2], [-2.5, 0.5, 2]]} color={cableColor} lineWidth={3} /&gt;

        &lt;OrbitControls makeDefault maxPolarAngle={Math.PI / 2.1} /&gt;
      &lt;/Canvas&gt;

      {/* لوحة الشرح التفاعلية والأسئلة الوزارية */}
      &lt;aside style={{
        position: 'absolute',
        top: 16,
        right: 16,
        width: 360,
        background: 'rgba(15, 23, 42, 0.92)',
        color: '#f8fafc',
        borderRadius: 12,
        padding: 16,
        border: '1px solid #334155'
      }}&gt;
        &lt;h2 style={{ margin: '0 0 4px', fontSize: 18, color: '#38bdf8' }}&gt;{selectedNode.title}&lt;/h2&gt;
        &lt;p style={{ margin: '0 0 12px', fontSize: 13, color: '#94a3b8' }}&gt;{selectedNode.subtitle}&lt;/p&gt;
        &lt;ul style={{ paddingRight: 18, margin: '0 0 12px', fontSize: 14, lineHeight: 1.6 }}&gt;
          {selectedNode.details.map((item, idx) =&gt; (
            &lt;li key={idx} style={{ marginBottom: 6 }}&gt;{item}&lt;/li&gt;
          ))}
        &lt;/ul&gt;
        &lt;div style={{ background: '#1e293b', padding: 10, borderRadius: 8, borderRight: '3px solid #f59e0b', fontSize: 13 }}&gt;
          {selectedNode.ministerialNote}
        &lt;/div&gt;
        &lt;div style={{ marginTop: 12, display: 'flex', gap: 6 }}&gt;
          &lt;button onClick={() =&gt; setCableType('coaxial')}&gt;قابلو محوري&lt;/button&gt;
          &lt;button onClick={() =&gt; setCableType('twisted')}&gt;مزدوج مجدول (RJ-45)&lt;/button&gt;
          &lt;button onClick={() =&gt; setCableType('fiber')}&gt;ألياف ضوئية&lt;/button&gt;
        &lt;/div&gt;
      &lt;/aside&gt;
    &lt;/div&gt;
  );
}
